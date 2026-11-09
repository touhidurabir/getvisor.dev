import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Visor docs",
    template: "%s · Visor docs",
  },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
