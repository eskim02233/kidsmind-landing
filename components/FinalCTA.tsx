"use client";

import { motion } from "framer-motion";
import DownloadButtons from "./DownloadButtons";

export default function FinalCTA() {
  return (
    <section
      id="download"
      className="py-20 sm:py-28 bg-gradient-to-b from-pastel-pink/20 via-pastel-blue/10 to-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-5xl mb-6">&#x1F496;</div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-deep-navy leading-tight mb-6">
            어제보다 오늘,
            <br />
            한 뼘 더 다정한 부모가 될
            <br />
            준비가 되셨나요?
          </h2>

          <p className="text-gray-500 text-base sm:text-lg mb-10 max-w-md mx-auto">
            지금 시작하세요. 아이와의 대화가 달라집니다.
          </p>

          <div className="flex justify-center">
            <DownloadButtons size="lg" showApple={true} />
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="text-green-400">&#x2713;</span>
              무료 사용
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-400">&#x2713;</span>
              개인정보 안전
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-400">&#x2713;</span>
              1분 가입
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
