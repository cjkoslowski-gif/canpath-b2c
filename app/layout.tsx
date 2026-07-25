import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CanPath | One intelligent path from arrival to belonging",
  description: "CanPath connects immigration progress, documents, settlement services and opportunity in one trusted newcomer journey.",
  keywords: ["CanPath", "Canada immigration", "newcomer settlement", "immigration technology", "newcomer services", "Canadian AI"],
  openGraph: { title: "CanPath", description: "Canada’s newcomer intelligence infrastructure.", type: "website" },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
