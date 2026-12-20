import React from 'react';
import { Facebook, Instagram, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 overflow-hidden text-white">
      {/* Curved top transition matching reference site */}
      <div className="w-full overflow-hidden leading-none bg-transparent">
        <svg
          viewBox="0 0 1440 48"
          className="w-full h-7 sm:h-11 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 C360,0 1080,0 1440,48 L1440,48 L0,48 Z"
            fill="url(#footerTopGrad)"
          />
          <defs>
            <linearGradient id="footerTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(46, 57, 209, 0.94)" />
              <stop offset="100%" stopColor="rgba(113, 78, 136, 0.91)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Gradient Body */}
      <div
        className="relative px-4 pt-6 pb-10 sm:pt-8 sm:pb-12"
        style={{
          background:
            'linear-gradient(135deg, rgba(113, 78, 136, 0.94), rgba(46, 57, 209, 0.95))',
        }}
      >
        {/* Subtle radial dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* Floating decorative particles */}
        <span className="particle-dot pointer-events-none absolute top-10 right-16 w-2 h-2 rounded-full bg-white/40" />
        <span
          className="particle-dot pointer-events-none absolute bottom-12 left-10 w-10 h-10 rounded-full border border-white/15"
          style={{ animationDelay: '1.2s' }}
        />
        <span
          className="particle-dot pointer-events-none absolute top-14 left-1/3 w-1.5 h-1.5 rounded-full bg-white/50"
          style={{ animationDelay: '2.1s' }}
        />

        <div className="relative mx-auto max-w-screen-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Right side (RTL): Logo + brand badge */}
            <div className="flex flex-col items-center sm:items-start gap-3">
              <BrandLogo size="lg" rounded="xl" />
              <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-1 text-xs sm:text-sm font-medium text-white/95">
                حقوق محفوظة لـ Ahmed Store
              </span>
            </div>

            {/* Left side (RTL): Frosted glass social & contact buttons */}
            <div className="flex items-center gap-3">
              <a
                href="tel:0555000000"
                aria-label="اتصل بنا"
                className="w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-sm flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-sm flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-sm flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <hr className="my-7 border-white/15" />

          {/* Frosted glass copyright container */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-6 py-4 text-center text-xs sm:text-sm text-white/90 space-y-1">
            <p dir="ltr">© 2026 Ahmed Store . All rights reserved.</p>
            <p className="font-medium">
              جميع الحقوق محفوظة لـ متجر أحمد للملابس الرجالية في الجزائر 🇩🇿
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
