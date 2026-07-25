import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CanPath | Newcomer journey product prototype",
  description: "A synthetic CanPath prototype exploring transparent newcomer journey organization and fictional resource matching.",
  keywords: ["CanPath", "Canada immigration", "newcomer settlement", "immigration technology", "newcomer services", "Canadian AI"],
  openGraph: { title: "CanPath prototype", description: "A synthetic newcomer journey and fictional resource-matching demonstration.", type: "website" },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
