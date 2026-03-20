"use client";

import { motion } from "framer-motion";
import DownloadButtons from "./DownloadButtons";
import QRCode from "./QRCode";
import HeroIllustration from "./HeroIllustration";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden bg-gradient-to-b from-pastel-blue/20 via-white to-pastel-pink/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-deep-navy leading-tight mb-6">
              아이의 마음을 기록하면,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
                잔소리 대신
              </span>{" "}
              마음을 여는
              <br />
              대화 주제가 도착합니다.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              끝나지 않는 양치 전쟁, 툭하면 터지는 울음... 흩어지는 감정들을
              먼저 모아주세요. 아이가 잠든 뒤 밀려오던 미안함과 후회를, 오늘
              밤엔 다정한 이해와 내일의 대화로 바꿔드릴게요.
              <br />
              <strong className="text-deep-navy">
                지금, 첫 기록을 남겨보세요.
              </strong>
            </p>

            <div className="flex flex-col items-center lg:items-start gap-6">
              <DownloadButtons size="lg" showApple={true} />

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">&#x2713;</span>
                  1분 만에 가입 완료
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-green-500">&#x2713;</span>
                  지금 바로 무료로 시작하기
                </span>
              </div>
            </div>
          </motion.div>

          {/* Illustration + QR */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <HeroIllustration />
            <QRCode />
          </motion.div>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-pastel-pink/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-pastel-blue/30 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
