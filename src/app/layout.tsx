import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UniverseProvider } from "@/context/UniverseContext";
import { UIProvider } from "@/context/UIContext";
import { AppProvider } from "@/context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "界外 (Outbounds) - 跨界探索平台",
  description: "基于UI级圈层隔离与随机破茧机制的青年跨界探索平台",
};

import { GlobalModals } from "@/components/GlobalModals";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollbarGutter: 'stable' }}
    >
      <body className="h-full">
        <UniverseProvider>
          <UIProvider>
            <AppProvider>
              {children}
              <GlobalModals />
            </AppProvider>
          </UIProvider>
        </UniverseProvider>
      </body>
    </html>
  );
}
