import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ChatDrawer from "@/components/layout/ChatDrawer";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Marwan Summakieh — Full-Stack & Systems Engineer",
  description:
    "Marwan Summakieh ships whole systems: a Linux distro that boots into a controller shell, a finished RTS and a VR game, a realtime multiplayer editor, and a paper-trading bot with a live dashboard. MSc Human-Centered AI @ DTU, Copenhagen.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Marwan Summakieh — Full-Stack & Systems Engineer",
    description: "Full-stack & systems engineer in Copenhagen. Recent work: MarwanOS, Neon Frontier, Storyroom, Trader, and an MSc thesis on prosthetic vision.",
    url: siteUrl,
    siteName: "Marwan Summakieh",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} wall font-sans text-chalk antialiased`}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
        <ChatDrawer />
      </body>
    </html>
  );
}
