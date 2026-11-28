import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UniverseProvider } from "@/context/UniverseContext";
import { UIProvider } from "@/context/UIContext";
import { AppProvider } from "@/context/AppContext";
import { GlobalModals } from "@/components/GlobalModals";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hyxhhh.site"),
  title: "界外 (Outbounds) · 三主题平行宇宙跨界社区 | 奕轩.Dev",
  description:
    "界外（Outbounds）是由黄奕轩（奕轩.Dev）基于 Next.js 16 与 React 19 独立开发的多宇宙跨界探索社区。融合极客宇宙 / 艺术馆 / 二次元三套独立 UI 视觉体系、手势卡片流、随机破茧跃迁、公会账本与神经链接聊天（字节跳动 Trae on Campus · 中南大学二等奖）。",
  keywords: [
    "界外",
    "Outbounds",
    "多宇宙社区",
    "Next.js 16",
    "React 19",
    "黄奕轩",
    "奕轩.Dev",
    "Trae on Campus",
  ],
  authors: [{ name: "黄奕轩 (Huang Yixuan · 奕轩.Dev)", url: "https://hyxhhh.site/" }],
  alternates: {
    canonical: "https://hyxhhh.site/outbounds",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://hyxhhh.site/outbounds",
    siteName: "界外 Outbounds · 奕轩.Dev",
    title: "界外 (Outbounds) · 三主题平行宇宙跨界探索社区",
    description:
      "极客宇宙 · 艺术馆 · 二次元三套独立 UI 视觉维度、手势卡片流、破茧跃迁与跨宇宙神经链接聊天。",
    images: [
      {
        url: "https://hyxhhh.site/outbounds/og-cover.png",
        width: 1200,
        height: 630,
        alt: "界外 (Outbounds) — 三主题平行宇宙跨界探索社区",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "界外 (Outbounds) · Multi-Universe Community Hub",
    description:
      "Three distinct UI universes (Hacker / Art / ACG), gesture card exploration, warp transitions & Neural Chat.",
    images: ["https://hyxhhh.site/outbounds/og-cover.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "界外 Outbounds",
  alternateName: "Outbounds Multi-Universe Hub",
  applicationCategory: "SocialNetworkingApplication",
  operatingSystem: "Web",
  url: "https://hyxhhh.site/outbounds",
  image: "https://hyxhhh.site/outbounds/og-cover.png",
  codeRepository: "https://github.com/hyxhhh1013/Outbounds",
  award: "字节跳动 Trae on Campus · 中南大学二等奖",
  description:
    "基于 Next.js 16 与 React 19 打造的跨界探索社区，包含极客/艺术/二次元三套独立视觉宇宙、手势卡片流与跨宇宙神经链接聊天。",
  creator: {
    "@type": "Person",
    "@id": "https://hyxhhh.site/#person",
    name: "黄奕轩",
    alternateName: ["Huang Yixuan", "奕轩.Dev"],
    url: "https://hyxhhh.site/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollbarGutter: "stable" }}
    >
      <body className="h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
