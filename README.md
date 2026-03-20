# KidsMind Landing Page

KidsMind 앱의 랜딩 페이지(홈페이지)입니다.

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Font:** Noto Sans KR (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# 의존성 설치
npm install

# 환경변수 설정
cp .env.local.example .env.local
# .env.local 파일을 편집하여 실제 값을 입력하세요
```

### Development

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

### Build

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 측정 ID |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel ID |
| `NEXT_PUBLIC_GOOGLE_PLAY_URL` | Google Play 스토어 앱 URL |

## Project Structure

```
app/
  layout.tsx          # Root layout (fonts, metadata, analytics)
  page.tsx            # Main landing page
  globals.css         # Global styles + Tailwind
components/
  GNB.tsx             # Sticky navigation bar
  HeroSection.tsx     # Hero banner with CTA
  ProblemSolution.tsx # 4-block problem/solution section
  SocialProof.tsx     # Expert quote + review carousel
  FinalCTA.tsx        # Final download CTA
  Footer.tsx          # Footer
  QRCode.tsx          # QR code (PC only)
  DownloadButtons.tsx # Google Play + Apple Store buttons
  HeroIllustration.tsx # SVG/CSS hero illustration
lib/
  analytics.tsx       # GA4 + Meta Pixel integration
docs/
  PRD.md              # Product Requirements Document
```
