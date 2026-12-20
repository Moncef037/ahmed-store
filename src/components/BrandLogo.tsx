import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'md' | 'xl' | 'full';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', rounded = 'md' }) => {
  const dim =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-12 h-12';
  const radius =
    rounded === 'full' ? 'rounded-full' : rounded === 'xl' ? 'rounded-xl' : 'rounded-lg';

  return (
    <div
      className={`${dim} ${radius} bg-black text-white flex flex-col items-center justify-center shadow-sm select-none shrink-0 border border-white/10`}
    >
      <svg
        viewBox="0 0 40 28"
        className="w-7 h-5 text-white"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7 5C9.5 9.5 14 11.5 20 11.5C26 11.5 30.5 9.5 33 5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M20 12L13 24H17.2L20 18.8L22.8 24H27L20 12Z"
          fill="currentColor"
        />
        <circle cx="20" cy="7.2" r="1.7" fill="#D4AF37" />
      </svg>
      <span className="text-[7px] font-bold tracking-[0.18em] leading-none mt-0.5">
        AHMED
      </span>
    </div>
  );
};
