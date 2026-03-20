"use client";

import { QRCodeSVG } from "qrcode.react";

export default function QRCode() {
  const playUrl =
    process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ||
    "https://play.google.com/store/apps/details?id=com.kidsmind";

  return (
    <div className="hidden lg:flex flex-col items-center gap-3 bg-white p-6 rounded-2xl shadow-lg">
      <QRCodeSVG
        value={playUrl}
        size={160}
        bgColor="#ffffff"
        fgColor="#1A2744"
        level="M"
      />
      <p className="text-sm text-gray-500 font-medium text-center">
        QR코드를 스캔하여
        <br />
        앱을 다운로드하세요
      </p>
    </div>
  );
}
