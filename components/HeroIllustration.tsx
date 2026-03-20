export default function HeroIllustration() {
  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 mx-auto">
      {/* Bed / Background circle */}
      <div className="absolute inset-0 bg-pastel-blue/40 rounded-full" />

      {/* Blanket */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-56 h-28 bg-pastel-pink/60 rounded-[40px] rounded-b-[60px]" />

      {/* Pillow */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-48 h-14 bg-white rounded-[30px] shadow-sm" />

      {/* Mom figure */}
      <div className="absolute top-20 left-14">
        {/* Head */}
        <div className="w-14 h-14 bg-pastel-yellow rounded-full flex items-center justify-center text-2xl">
          <span role="img" aria-label="엄마">&#x1F469;</span>
        </div>
        {/* Body hint */}
        <div className="w-10 h-16 bg-pastel-pink/50 rounded-xl mx-auto -mt-1" />
      </div>

      {/* Child figure */}
      <div className="absolute top-24 right-14">
        {/* Head */}
        <div className="w-11 h-11 bg-pastel-yellow rounded-full flex items-center justify-center text-xl">
          <span role="img" aria-label="아이">&#x1F9D2;</span>
        </div>
        {/* Body hint */}
        <div className="w-8 h-12 bg-pastel-blue/50 rounded-xl mx-auto -mt-1" />
      </div>

      {/* Phone in mom's hand */}
      <div className="absolute top-[120px] left-[88px] w-7 h-11 bg-deep-navy rounded-md flex items-center justify-center shadow-md">
        <div className="w-5 h-8 bg-pastel-blue/80 rounded-sm text-[6px] flex items-center justify-center">
          <span role="img" aria-label="하트">&#x1F496;</span>
        </div>
      </div>

      {/* Stars / sparkles */}
      <div className="absolute top-8 right-12 text-xl animate-pulse">&#x2728;</div>
      <div className="absolute top-12 left-10 text-lg animate-pulse" style={{ animationDelay: "0.5s" }}>&#x2B50;</div>
      <div className="absolute bottom-16 right-10 text-lg animate-pulse" style={{ animationDelay: "1s" }}>&#x1F31F;</div>

      {/* Moon */}
      <div className="absolute top-4 right-20 text-3xl">&#x1F319;</div>

      {/* Floating hearts */}
      <div className="absolute top-6 left-24 text-sm animate-bounce" style={{ animationDelay: "0.3s" }}>&#x1F497;</div>
      <div className="absolute bottom-20 left-8 text-sm animate-bounce" style={{ animationDelay: "0.8s" }}>&#x1F49B;</div>
    </div>
  );
}
