import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/layout/RootShell";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a4f8b",
};

export default function NepaliLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell lang="ne">{children}</RootShell>;
}
