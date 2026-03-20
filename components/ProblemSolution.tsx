"use client";

import { motion } from "framer-motion";

interface Block {
  pain: string;
  solutionTitle: string;
  solution: string;
  icon: string;
  illustration: React.ReactNode;
  bgColor: string;
}

const blocks: Block[] = [
  {
    pain: "요즘 우리 아이, 왜 이렇게 사소한 일에 화를 자주 낼까요?",
    solutionTitle: "감정 돋보기",
    solution:
      "막연한 걱정은 이제 그만. 짧은 메모와 감정 카드를 쌓아보세요. 언제, 어떤 상황에서 아이의 마음이 닫히는지 명확한 패턴을 발견하고 지혜로운 솔루션을 찾을 수 있습니다.",
    icon: "&#x1F50D;",
    illustration: (
      <div className="relative w-48 h-48 mx-auto">
        <div className="absolute inset-4 bg-pastel-yellow/40 rounded-2xl" />
        {/* Emotion cards stack */}
        <div className="absolute top-8 left-8 w-20 h-24 bg-white rounded-xl shadow-md flex flex-col items-center justify-center gap-1 -rotate-6">
          <span className="text-2xl">&#x1F622;</span>
          <span className="text-[10px] text-gray-400">슬픔</span>
        </div>
        <div className="absolute top-6 right-6 w-20 h-24 bg-white rounded-xl shadow-md flex flex-col items-center justify-center gap-1 rotate-3">
          <span className="text-2xl">&#x1F620;</span>
          <span className="text-[10px] text-gray-400">화남</span>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-20 h-24 bg-white rounded-xl shadow-md flex flex-col items-center justify-center gap-1">
          <span className="text-2xl">&#x1F60A;</span>
          <span className="text-[10px] text-gray-400">행복</span>
        </div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-3xl">&#x1F50D;</div>
      </div>
    ),
    bgColor: "bg-pastel-yellow/10",
  },
  {
    pain: "아이 속마음은 모르겠고, 매일 똑같은 잔소리만 반복하고 있어요.",
    solutionTitle: "매일 밤의 라디오",
    solution:
      '"오늘 유치원에서 뭐 했어?"라는 뻔한 질문 대신, 오늘 아이가 느낀 감정을 바탕으로 맞춤형 대화 주제를 제안받으세요. 매일 밤 다른 주제로 자연스럽게 아이의 마음을 여는 대화가 시작됩니다.',
    icon: "&#x1F399;",
    illustration: (
      <div className="relative w-48 h-48 mx-auto">
        <div className="absolute inset-4 bg-pastel-blue/30 rounded-2xl" />
        {/* Microphone */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-4xl">&#x1F399;</div>
        {/* Chat bubbles */}
        <div className="absolute top-20 left-6 bg-white rounded-2xl rounded-bl-sm px-3 py-2 shadow-sm max-w-[100px]">
          <p className="text-[10px] text-gray-600">오늘 속상했던 거 엄마한테 얘기해줄래?</p>
        </div>
        <div className="absolute bottom-8 right-6 bg-pastel-pink rounded-2xl rounded-br-sm px-3 py-2 shadow-sm max-w-[100px]">
          <p className="text-[10px] text-deep-navy">친구가 같이 안 놀아줬어...</p>
        </div>
        <div className="absolute bottom-4 left-8 text-lg animate-pulse">&#x1F4AC;</div>
      </div>
    ),
    bgColor: "bg-pastel-blue/10",
  },
  {
    pain: "매일 아침 양치 전쟁, 나만 이렇게 애를 키우는 걸까?",
    solutionTitle: "따뜻한 광장",
    solution:
      "혼자 끙끙 앓지 마세요. 나와 똑같은 나이, 똑같은 기질의 아이를 키우는 부모님들은 어떤 고민을 하고 어떻게 대처하는지 체계적으로 확인하고 서로 위로를 나눌 수 있습니다.",
    icon: "&#x1F497;",
    illustration: (
      <div className="relative w-48 h-48 mx-auto">
        <div className="absolute inset-4 bg-pastel-pink/30 rounded-2xl" />
        {/* People circle */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 flex -space-x-2">
          <div className="w-10 h-10 bg-pastel-yellow rounded-full flex items-center justify-center text-lg border-2 border-white">&#x1F469;</div>
          <div className="w-10 h-10 bg-pastel-blue rounded-full flex items-center justify-center text-lg border-2 border-white">&#x1F468;</div>
          <div className="w-10 h-10 bg-pastel-pink rounded-full flex items-center justify-center text-lg border-2 border-white">&#x1F469;</div>
        </div>
        {/* Hearts */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-2">
          <span className="text-xl animate-bounce" style={{ animationDelay: "0s" }}>&#x1F497;</span>
          <span className="text-xl animate-bounce" style={{ animationDelay: "0.2s" }}>&#x1F49B;</span>
          <span className="text-xl animate-bounce" style={{ animationDelay: "0.4s" }}>&#x1F497;</span>
        </div>
        {/* Support text */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-xl px-3 py-1.5 shadow-sm">
          <p className="text-[10px] text-gray-500 text-center">함께하면 힘이 나요</p>
        </div>
      </div>
    ),
    bgColor: "bg-pastel-pink/10",
  },
  {
    pain: '처음 "엄마"라고 부른 날, 혼자 신발을 신은 날... 그 예쁜 순간들이 자꾸 잊혀져요.',
    solutionTitle: "타임 캡슐",
    solution:
      "힘들었던 날만 있는 건 아니잖아요. 아이가 훌쩍 자라버린 특별한 순간들을 별표와 함께 기록하세요. 지칠 때 언제든 꺼내볼 수 있는 평생의 자산이 됩니다.",
    icon: "&#x1F4E6;",
    illustration: (
      <div className="relative w-48 h-48 mx-auto">
        <div className="absolute inset-4 bg-pastel-yellow/30 rounded-2xl" />
        {/* Treasure box */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2">
          <div className="w-24 h-16 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-xl rounded-t-2xl flex items-center justify-center shadow-md">
            <span className="text-3xl">&#x2B50;</span>
          </div>
          <div className="w-24 h-3 bg-yellow-500/60 rounded-b-lg mx-auto" />
        </div>
        {/* Floating memories */}
        <div className="absolute top-6 left-6 text-sm animate-bounce" style={{ animationDelay: "0s" }}>&#x1F31F;</div>
        <div className="absolute top-4 right-8 text-sm animate-bounce" style={{ animationDelay: "0.3s" }}>&#x2728;</div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white rounded-xl px-3 py-1.5 shadow-sm">
          <p className="text-[10px] text-gray-500 text-center">소중한 순간들</p>
        </div>
        <div className="absolute bottom-6 right-6 text-lg">&#x1F496;</div>
      </div>
    ),
    bgColor: "bg-pastel-yellow/10",
  },
];

export default function ProblemSolution() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-deep-navy mb-4">
            이런 고민, 해본 적 있으신가요?
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            KidsMind가 부모님의 마음 속 고민을 하나씩 풀어드립니다.
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-24">
          {blocks.map((block, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${block.bgColor} rounded-3xl p-6 sm:p-10`}
              >
                {/* Illustration */}
                <div className={`${isEven ? "md:order-1" : "md:order-2"}`}>
                  {block.illustration}
                </div>

                {/* Text */}
                <div className={`${isEven ? "md:order-2" : "md:order-1"}`}>
                  {/* Pain */}
                  <div className="bg-white/80 rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm mb-1">부모님의 고민</p>
                    <p className="text-deep-navy font-medium text-lg leading-relaxed">
                      &ldquo;{block.pain}&rdquo;
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="flex items-start gap-3">
                    <span
                      className="text-2xl shrink-0 mt-1"
                      dangerouslySetInnerHTML={{ __html: block.icon }}
                    />
                    <div>
                      <h3 className="text-xl font-bold text-deep-navy mb-2">
                        {block.solutionTitle}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {block.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
