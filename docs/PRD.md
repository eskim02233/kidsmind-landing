# KidsMind Landing Page PRD
**Version**: 1.0
**Last Updated**: 2026-03-20
**Status**: Approved
**Owner**: PM Agent

---

## 1. Executive Summary

### Problem Statement
KidsMind 앱이 Google Play에 출시되었으나, 앱스토어 외부에서 제품의 가치를 전달하고 다운로드를 유도할 랜딩 페이지가 없음.

### Proposed Solution
Next.js 14 기반 원페이지 스크롤 랜딩 페이지. 모바일 퍼스트 반응형 디자인, Framer Motion 스크롤 애니메이션, Sticky CTA 헤더.

### Expected Business Impact
- 광고/SEO 유입 트래픽의 다운로드 전환율 극대화
- 브랜드 신뢰도 향상 (전문가 추천, 유저 리뷰)
- Meta Pixel / GA4 기반 마케팅 퍼널 분석 기반 확보

---

## 2. Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- npm
- Noto Sans KR (Google Fonts)

## 3. Design System
- Colors: 파스텔 핑크(#FFD6E0), 파스텔 블루(#C8E6FF), 파스텔 옐로우(#FFF3C8), 화이트(#FFFFFF), 딥 네이비(#1A2744)
- Font: Noto Sans KR (300, 400, 500, 700)
- Illustration: 이모지 + SVG + CSS (실제 이미지 없음)
- Responsive: 모바일 퍼스트

## 4. Sections
- GNB (sticky, Google Play CTA)
- Hero (메인카피, 서브카피, CTA, QR, 일러스트)
- Problem & Solution (4블록 지그재그, Framer Motion)
- Social Proof (전문가 quote, 리뷰 캐러셀)
- Final CTA
- Footer

## 5. Analytics
- GA4 + Meta Pixel (환경변수 기반)
- .env.local.example 제공
