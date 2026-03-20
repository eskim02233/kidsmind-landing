export default function Footer() {
  return (
    <footer className="bg-deep-navy text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">&#x1F9E0;</span>
              <span className="text-lg font-bold text-white">KidsMind</span>
            </div>
            <p className="text-sm leading-relaxed">
              아이의 마음을 기록하고,
              <br />
              더 깊은 대화를 시작하세요.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">서비스</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  기능소개
                </a>
              </li>
              <li>
                <a href="#social-proof" className="hover:text-white transition-colors">
                  전문가 추천
                </a>
              </li>
              <li>
                <a href="#download" className="hover:text-white transition-colors">
                  다운로드
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">법적 고지</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  이용약관
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  개인정보처리방침
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-3">문의</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:contact@kidsmind.app"
                  className="hover:text-white transition-colors"
                >
                  contact@kidsmind.app
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/kidsmind.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Business Info */}
        <div className="border-t border-white/10 pt-8">
          <div className="text-xs text-gray-500 space-y-1">
            <p>
              (주)키즈마인드 | 대표: OOO | 사업자등록번호: 000-00-00000
            </p>
            <p>
              서울특별시 OO구 OO로 000, 0층 | 통신판매업 신고번호:
              제0000-서울OO-0000호
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            &copy; 2026 KidsMind. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
