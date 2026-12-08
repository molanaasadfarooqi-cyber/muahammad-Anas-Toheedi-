import {useState} from 'react';
import {Image as ImageIcon, Moon, Sun} from 'lucide-react';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const COVER_IMAGE_PATH =
  '/assets/aistudio/facebook-page-cover-1796748653117_9e7b9020.png';

export function HeroSection({theme, onToggleTheme}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-4 pb-8 lg:pt-6 lg:pb-10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-end pb-4 mb-5 border-b border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>تاریک موڈ</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>روشن موڈ</span>
              </>
            )}
          </button>
        </div>

        {/* Centered Top Cover Banner (First Visual on Load) */}
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          {imgError ? (
            <div className="py-16 px-6 flex flex-col items-center justify-center gap-3 text-center text-zinc-600 dark:text-zinc-300">
              <ImageIcon className="w-8 h-8 opacity-60" strokeWidth={1.5} />
              <span className="font-nastaliq text-2xl">محمد انس توحیدی</span>
            </div>
          ) : (
            <img
              src={COVER_IMAGE_PATH}
              alt="محمد انس توحیدی — رابطہ 03159282595"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto block object-contain"
            />
          )}
        </div>

        {/* Centered Main Identity Hero */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center space-y-4 pt-6 pb-2 lg:pt-8">
          <h1
            style={{fontSize: 'clamp(3.75rem, 8vw, 6.5rem)'}}
            className="font-nastaliq text-zinc-950 dark:text-zinc-50 leading-[1.6] text-balance"
          >
            محمد انس توحیدی
          </h1>

          <p className="font-nastaliq text-2xl sm:text-3xl text-emerald-800 dark:text-emerald-400 leading-[1.9]">
            خاکپائے علماء دیوبند
          </p>
        </div>
      </div>
    </section>
  );
}
