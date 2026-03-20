import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/lib/analytics";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KidsMind - 아이의 마음을 기록하면, 대화가 시작됩니다",
  description:
    "아이의 감정을 기록하고, 잔소리 대신 마음을 여는 대화 주제를 받아보세요. 부모와 아이의 더 깊은 소통을 돕는 감정 기록 앱.",
  keywords: ["아이 감정", "감정 기록", "육아", "부모", "대화 주제", "KidsMind"],
  openGraph: {
    title: "KidsMind - 아이의 마음을 기록하면, 대화가 시작됩니다",
    description:
      "아이의 감정을 기록하고, 잔소리 대신 마음을 여는 대화 주제를 받아보세요.",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "KidsMind - 아이의 마음을 기록하면, 대화가 시작됩니다",
    description:
      "아이의 감정을 기록하고, 잔소리 대신 마음을 여는 대화 주제를 받아보세요.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <head>
        <Analytics />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
