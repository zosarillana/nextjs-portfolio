import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Special_Elite } from "next/font/google";
import "./globals.css";
import "./theme.css";
import Preloader from "@/components/PreLoader";
import Cursor from "@/components/Cursor";
import AsciiBackground from "@/components/AsciiBackground";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const type = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-type",
});

export const metadata: Metadata = {
  title: "Zoren Jake Sarillana | Software Engineer in Davao City",
  description:
    "Software Engineer based in Davao City, Philippines. Angular, React, Laravel, and ASP.NET.",
  openGraph: {
    title: "Zo Sarillana | Software Engineer",
    description: "Front end and back end software engineer in Davao City.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${type.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
      </head>
      <body>
        <AsciiBackground />
        <Preloader />
        <Cursor />
        {children}
      </body>
    </html>
  );
}