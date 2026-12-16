import type { Metadata } from "next";
import { Besley, Figtree } from "next/font/google";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ChatDrawer from "@/components/layout/ChatDrawer";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const besley = Besley({ variable: "--font-besley", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Marwan Summakieh, Game Developer in Copenhagen",
  description:
    "Game developer in Copenhagen. Programmer on Detective Rivers, Aphotic and Klub Quest at DADIU, maker of the Unity RTS Neon Frontier, and building PC1, a Linux games console with an interface made in Godot. MSc Human-Centered AI @ DTU.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Marwan Summakieh, Game Developer in Copenhagen",
    description: "I make games, and I'm building the console to play them on. Recent work: Detective Rivers, Neon Frontier, Aphotic, Reel Deal, Klub Quest and PC1.",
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
      <body className={`${besley.variable} ${figtree.variable} font-sans antialiased`}>
        <SiteHeader />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
        <ChatDrawer />
      </body>
    </html>
  );
}
