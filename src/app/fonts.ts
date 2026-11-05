import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";

// Downloaded at build time and served from the site itself; no requests to
// Google from the visitor's browser.

export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-display",
});

export const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});
