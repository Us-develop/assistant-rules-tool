import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Team rules craft tool",
  description:
    "Generate AGENTS.md and Cursor rules for your repository in guided steps. Bilingual (NL/EN).",
  icons: {
    icon: "/logo-us.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#191A1B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
