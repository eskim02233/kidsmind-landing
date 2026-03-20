"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

const reviews = [
  {
    text: "어제도 소리 지르고 잤는데, 오늘 아침 이 앱이 준 주제로 말 건넸더니 아이가 처음으로 자기 속마음을 얘기해 줬어요.",
    author: "9세 남아 엄마",
    emoji: "&#x1F62D;",
  },
  {
    text: "감정 기록 2주 했더니, 우리 아이가 화내는 패턴을 발견했어요. 배가 고플 때였더라고요... 이제는 미리 간식을 챙겨줘요.",
    author: "6세 여아 아빠",
    emoji: "&#x1F4A1;",
  },
  {
    text: "매일 자기 전에 아이랑 앱 같이 보면서 오늘 기분 얘기하는 게 루틴이 됐어요. 일기처럼 쌓이는 게 신기하고 뿌듯해요.",
    author: "4세 남아 엄마",
    emoji: "&#x1F60A;",
  },
];

export default function SocialProof() {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = useCallback(() => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, [nextReview]);

  return (
    <section id="social-proof" className="py-20 sm:py-28 bg-deep-navy text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Expert Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto mb-20"
        >
          <div className="text-center mb-10">
            <span className="text-pastel-yellow text-sm font-medium tracking-widest uppercase">
              Expert Recommendation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-3">
              전문가가 추천합니다
            </h2>
          </div>

          <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 sm:p-10 border border-white/10">
            {/* Quote mark */}
            <div className="absolute -top-4 left-8 text-5xl text-pastel-yellow/60 font-serif">
              &ldquo;
            </div>

            <blockquote className="text-base sm:text-lg leading-relaxed text-gray-200 mb-8 mt-4">
              아이의 행동을 교정하려 하기 전에, 부모가 먼저 아이의 감정을
              구조적으로 관찰하는 것이 상호작용의 핵심입니다. KidsMind는
              흩어지는 일상의 감정을 의미 있는 데이터와 대화의 연결고리로
              바꾸어 주는 훌륭한 도구입니다. 진료실 밖에서도 부모님들이 아이의
              마음을 주도적으로 읽어낼 수 있도록 돕는 이 따뜻한 시도를 적극
              추천합니다.
            </blockquote>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-pastel-blue/20 rounded-full flex items-center justify-center text-2xl">
                &#x1F468;&#x200D;&#x2695;&#xFE0F;
              </div>
              <div>
                <p className="font-semibold text-white">OOO 원장</p>
                <p className="text-sm text-gray-400">
                  서울아산병원 소아청소년과 전문의
                </p>
                <p className="text-sm text-gray-400">
                  대한소아청소년신의학회 정회원
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* User Reviews Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-10">
            부모님들의 이야기
          </h3>

          <div className="max-w-2xl mx-auto">
            <div className="relative overflow-hidden">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ease-in-out ${
                    index === currentReview
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 absolute inset-0 translate-x-8"
                  }`}
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
                    <div className="flex items-start gap-4">
                      <span
                        className="text-3xl shrink-0"
                        dangerouslySetInnerHTML={{ __html: review.emoji }}
                      />
                      <div>
                        <p className="text-gray-200 leading-relaxed mb-4 text-base sm:text-lg">
                          &ldquo;{review.text}&rdquo;
                        </p>
                        <p className="text-pastel-yellow text-sm font-medium">
                          -- {review.author}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentReview
                      ? "bg-pastel-yellow w-6"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`리뷰 ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
