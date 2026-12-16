import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://canpath-b2c.vercel.app"),
  title: "CanPath | Newcomer journey product prototype",
  description: "A synthetic CanPath prototype exploring transparent newcomer journey organization and fictional resource matching.",
  keywords: ["CanPath", "Canada immigration", "newcomer settlement", "immigration technology", "newcomer services", "Canadian AI"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "CanPath prototype",
    description: "A synthetic newcomer journey and fictional resource-matching demonstration.",
    type: "website",
    url: "/",
    siteName: "CanPath",
    images: [{
      url: "/canpath-hero-family.jpg?v=20261216",
      width: 1600,
      height: 1200,
      alt: "A family walking together in a Canadian city",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CanPath prototype",
    description: "A synthetic newcomer journey and fictional resource-matching demonstration.",
    images: ["/canpath-hero-family.jpg?v=20261216"],
  },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
