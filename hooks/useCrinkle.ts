"use client";
import { useCallback, useEffect, useRef } from "react";

type AC = typeof AudioContext;

/** Paper crinkle made from filtered noise bursts, so there is no audio file to ship. */
export function useCrinkle() {
  const ctx = useRef<AudioContext | null>(null);
  const noise = useRef<AudioBuffer | null>(null);
  const last = useRef(0);

  // Must be called from a click: browsers only allow audio after a user gesture
  const enable = useCallback(async () => {
    if (!ctx.current) {
      const Ctor: AC | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: AC }).webkitAudioContext;
      if (!Ctor) return false;
      const c = new Ctor();
      const buf = c.createBuffer(1, c.sampleRate, c.sampleRate); // 1 second of white noise
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      ctx.current = c;
      noise.current = buf;
    }
    await ctx.current.resume();
    return true;
  }, []);

  const disable = useCallback(() => {
    void ctx.current?.suspend();
  }, []);

  const play = useCallback((intensity: number) => {
    const c = ctx.current, buf = noise.current;
    if (!c || !buf || c.state !== "running") return;
    const now = c.currentTime;
    if (now - last.current < 0.14) return; // don't machine-gun
    last.current = now;

    // A crinkle is lots of tiny, sharp, random clicks in the high frequencies
    const hits = 4 + Math.floor(Math.random() * 5);
    for (let i = 0; i < hits; i++) {
      const t = now + Math.random() * 0.14;
      const src = c.createBufferSource();
      src.buffer = buf;
      const band = c.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 2500 + Math.random() * 4500;
      band.Q.value = 0.9;
      const gain = c.createGain();
      const peak = (0.05 + Math.random() * 0.1) * intensity;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02 + Math.random() * 0.05);
      src.connect(band);
      band.connect(gain);
      gain.connect(c.destination);
      src.start(t, Math.random() * 0.8, 0.1);
    }
  }, []);

  useEffect(
    () => () => {
      void ctx.current?.close();
      ctx.current = null;
    },
    []
  );

  return { enable, disable, play };
}