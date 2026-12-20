import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Undo2 } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="relative min-h-[75vh] flex items-center justify-center px-4 py-16 text-white overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, rgba(113, 78, 136, 0.96), rgba(46, 57, 209, 0.96))',
      }}
    >
      {/* Animated space particles */}
      <span className="particle-dot pointer-events-none absolute top-16 right-1/4 w-2 h-2 rounded-full bg-white/60" />
      <span
        className="particle-dot pointer-events-none absolute bottom-20 left-1/4 w-3 h-3 rounded-full bg-white/40"
        style={{ animationDelay: '1.5s' }}
      />
      <span
        className="particle-dot pointer-events-none absolute top-1/3 left-16 w-1.5 h-1.5 rounded-full bg-white/50"
        style={{ animationDelay: '2.5s' }}
      />

      <div className="relative z-10 text-center max-w-md space-y-5">
        <div
          dir="ltr"
          className="text-7xl sm:text-8xl font-extrabold tracking-widest select-none drop-shadow-md flex items-center justify-center gap-2"
        >
          <span>4</span>
          <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white text-[#2E39D1] text-4xl font-black shadow-lg">
            👀
          </span>
          <span>4</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold">عذراً! ضعت في الفضاء</h1>
        <p className="text-sm sm:text-base text-white/85">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. يمكنك العودة إلى المتجر لاكتشاف أحدث التشكيلات.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-xl bg-white text-[#2E39D1] hover:bg-gray-100 font-bold px-5 py-2.5 text-sm shadow-md transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
          >
            <Undo2 className="w-4 h-4" />
            <span>الرجوع للخلف</span>
          </button>
        </div>
      </div>
    </div>
  );
};
