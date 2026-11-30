import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Visor guides",
    template: "%s · Visor",
  },
};

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
