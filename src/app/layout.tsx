import type { Metadata, Viewport } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const retroFont = Press_Start_2P({
  weight: "400",
  variable: "--font-retro",
  subsets: ["latin"],
  preload: true,
});

export const metadata: Metadata = {
  title: "Retro Snake",
  description: "A modern neon-styled retro snake game built with Next.js",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0f0c29",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${retroFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0f0c29]">{children}</body>
    </html>
  );
}
