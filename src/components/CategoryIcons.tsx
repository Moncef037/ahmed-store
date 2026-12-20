import React from 'react';
import type { CategoryItem } from '../data/products';

export const CategoryIcon: React.FC<{ id: CategoryItem['id'] }> = ({ id }) => {
  switch (id) {
    case 'all':
      return (
        <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-12 sm:h-12" fill="none">
          <path
            d="M32 10C19.85 10 10 19.85 10 32C10 44.15 19.85 54 32 54C41.8 54 50.1 47.6 53 38.7"
            stroke="#714E88"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path d="M54 34L44 40L52 46L54 34Z" fill="#714E88" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#EAB308"
            fontWeight="800"
            fontSize="13"
            fontFamily="sans-serif"
          >
            ALL
          </text>
        </svg>
      );
    case 'classic-sport':
      return (
        <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-12 sm:h-12" fill="none">
          <path
            d="M20 14L10 22L15 30L20 27V50H44V27L49 30L54 22L44 14L38 18H26L20 14Z"
            fill="#E0E7FF"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M26 18L32 28L38 18" stroke="#2E39D1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="32" y1="28" x2="32" y2="50" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="35.5" cy="34" r="1.5" fill="#1E293B" />
          <circle cx="35.5" cy="41" r="1.5" fill="#1E293B" />
        </svg>
      );
    case 'winter-jak':
      return (
        <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-12 sm:h-12" fill="none">
          <path
            d="M22 12C22 9.8 26.5 8 32 8C37.5 8 42 9.8 42 12L52 20L48 34L43 32V52H21V32L16 34L12 20L22 12Z"
            fill="#FDE68A"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M24 14C26 18 38 18 40 14" stroke="#714E88" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="32" y1="17" x2="32" y2="52" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="23" y="34" width="6" height="8" rx="1.5" fill="#FFFBEB" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="35" y="34" width="6" height="8" rx="1.5" fill="#FFFBEB" stroke="#1E293B" strokeWidth="1.8" />
        </svg>
      );
    case 'jogging':
      return (
        <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-12 sm:h-12" fill="none">
          <path
            d="M20 12H44L48 52H36L32 28L28 52H16L20 12Z"
            fill="#DDD6FE"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="20" y1="18" x2="44" y2="18" stroke="#714E88" strokeWidth="2.5" />
          <path d="M29 18V23M35 18V23" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="22" x2="16" y2="48" stroke="#2E39D1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="46" y1="22" x2="48" y2="48" stroke="#2E39D1" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bundles':
      return (
        <svg viewBox="0 0 64 64" className="w-9 h-9 sm:w-12 sm:h-12" fill="none">
          <rect x="14" y="24" width="36" height="28" rx="4" fill="#BBF7D0" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="11" y="17" width="42" height="9" rx="3" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="32" y1="17" x2="32" y2="52" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M32 17C28 11 21 11 21 15C21 17 26 17 32 17Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M32 17C36 11 43 11 43 15C43 17 38 17 32 17Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
        </svg>
      );
  }
};
