import type { IconType } from "react-icons";
import { FaCode, FaVideo } from "react-icons/fa";
import { DiCss3, DiMsqlServer, DiPhotoshop } from "react-icons/di";
import {
  SiAngular, SiBootstrap, SiDotnet, SiFirebase, SiFlutter, SiHtml5, SiJavascript,
  SiLaravel, SiMysql, SiOpenjdk, SiPhp, SiPython, SiReact, SiStackoverflow,
  SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";

const icons: Record<string, { Icon: IconType; color: string }> = {
  // Front end
  TypeScript:     { Icon: SiTypescript,    color: "#3178C6" },
  Angular:        { Icon: SiAngular,       color: "#DD0031" },
  React:          { Icon: SiReact,         color: "#0EA5C6" },
  Vite:           { Icon: SiVite,          color: "#646CFF" },
  "Tailwind CSS": { Icon: SiTailwindcss,   color: "#06B6D4" },
  Bootstrap:      { Icon: SiBootstrap,     color: "#7952B3" },
  JavaScript:     { Icon: SiJavascript,    color: "#D9A400" },
  HTML5:          { Icon: SiHtml5,         color: "#E34F26" },
  CSS:            { Icon: DiCss3,          color: "#1572B6" },
  // Back end
  PHP:            { Icon: SiPhp,           color: "#777BB4" },
  Laravel:        { Icon: SiLaravel,       color: "#FF2D20" },
  "ASP.NET":      { Icon: SiDotnet,        color: "#512BD4" },
  MySQL:          { Icon: SiMysql,         color: "#4479A1" },
  MSSQL:          { Icon: DiMsqlServer,    color: "#CC2927" },
  Firebase:       { Icon: SiFirebase,      color: "#F59E0B" },
  Python:         { Icon: SiPython,        color: "#3776AB" },
  Java:           { Icon: SiOpenjdk,       color: "#ED8B00" },
  // Others
  Flutter:        { Icon: SiFlutter,       color: "#0175C2" },
  Photoshop:      { Icon: DiPhotoshop,     color: "#31A8FF" },
  Filmora:        { Icon: FaVideo,         color: "#00B8A0" },
  "Stack Overflow": { Icon: SiStackoverflow, color: "#F48024" },
};

export default function ToolIcon({
  name, size = 18, selected = false, className = "",
}: { name: string; size?: number; selected?: boolean; className?: string }) {
  const { Icon, color } = icons[name] ?? { Icon: FaCode, color: "currentColor" };
  return (
    <Icon
      aria-hidden="true"
      size={size}
      className={`shrink-0 ${className}`}
      // When the chip is selected (yellow fill), drop the brand color and inherit
      // the dark text color so the icon never disappears into the yellow.
      style={selected ? undefined : { color }}
    />
  );
}