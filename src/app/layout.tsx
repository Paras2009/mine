import type { Metadata } from "next";
import { Playfair_Display, Poppins, Great_Vibes } from "next/font/google";
import "./globals.css";
import { config } from "@/content";
import SmoothScroll from "@/components/SmoothScroll";
import CursorAndEffects from "@/components/CursorAndEffects";
import BackgroundMusic from "@/components/BackgroundMusic";
import EasterEggs from "@/components/EasterEggs";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${playfair.variable} ${greatVibes.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <CursorAndEffects />
        <BackgroundMusic />
        <EasterEggs />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
