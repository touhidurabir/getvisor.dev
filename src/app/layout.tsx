import type { Metadata, Viewport } from "next";
import { body, display, mono } from "./fonts";
import { themeScript } from "./theme-script";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Visor: supervisord in your menu bar",
    template: "%s · Visor",
  },
  description:
    "Visor is a free menu-bar app for macOS and Linux that watches your supervisord processes, follows their logs and explains their configs in plain English.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B1119" },
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      // The inline script below may add data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
