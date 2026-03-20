"use client";

import { useState, useEffect } from "react";

export default function GNB() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const playUrl =
    process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ||
    "https://play.google.com/store/apps/details?id=com.kidsmind";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#features", label: "기능소개" },
    { href: "#social-proof", label: "전문가 추천" },
    { href: "#download", label: "다운로드" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">&#x1F9E0;</span>
            <span className="text-xl font-bold text-deep-navy">KidsMind</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-deep-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button (always visible) */}
          <a
            href={playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-deep-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-deep-navy-light transition-colors shadow"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 01-.497-1.481V3.295c0-.554.19-1.063.496-1.48zM14.855 13.063l2.469 2.469-8.924 5.065 6.455-7.534zM18.298 8.99l2.514 1.426a1.186 1.186 0 010 2.066l-2.514 1.427-2.762-2.46 2.762-2.46zM8.4 3.403l8.924 5.065-2.469 2.469L8.4 3.403z" />
            </svg>
            다운로드
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-deep-navy"
            aria-label="메뉴 열기"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm font-medium text-gray-600 hover:text-deep-navy py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href={playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-deep-navy text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 01-.497-1.481V3.295c0-.554.19-1.063.496-1.48zM14.855 13.063l2.469 2.469-8.924 5.065 6.455-7.534zM18.298 8.99l2.514 1.426a1.186 1.186 0 010 2.066l-2.514 1.427-2.762-2.46 2.762-2.46zM8.4 3.403l8.924 5.065-2.469 2.469L8.4 3.403z" />
              </svg>
              Google Play 다운로드
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
