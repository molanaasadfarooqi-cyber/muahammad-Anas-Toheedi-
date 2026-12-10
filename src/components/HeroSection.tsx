import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';

const COVER_IMAGE_PATH = '/assets/cover-banner.webp';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-5 pb-10 lg:pt-8 lg:pb-14">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Scrolling Welcome Strip */}
        <div
          dir="ltr"
          aria-label="ویب سائٹ آمد پر خوش آمدید"
          className="max-w-5xl mx-auto mb-6 rounded-xl border border-emerald-950/20 dark:border-emerald-800 bg-emerald-900 dark:bg-emerald-950 overflow-hidden py-2 shadow-sm"
        >
          <div className="marquee-mask overflow-hidden">
            <div className="animate-urdu-marquee">
              {[0, 1].map((loopIdx) => (
                <div
                  key={loopIdx}
                  dir="rtl"
                  aria-hidden={loopIdx === 1}
                  className="flex items-center shrink-0"
                >
                  {[0, 1, 2].map((itemIdx) => (
                    <span
                      key={itemIdx}
                      className="font-nastaliq text-xl sm:text-2xl text-white leading-[2] whitespace-nowrap px-10 inline-flex items-center gap-8"
                    >
                      <span>ویب سائٹ آمد پر خوش آمدید</span>
                      <span
                        aria-hidden="true"
                        className="text-amber-300/90 text-sm"
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Framed Cover Banner */}
        <div className="max-w-5xl mx-auto rounded-2xl p-1.5 sm:p-2 bg-white dark:bg-zinc-900 border border-stone-200/90 dark:border-zinc-800 shadow-sm">
          <div className="rounded-xl overflow-hidden bg-stone-50 dark:bg-zinc-950">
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
        </div>

        {/* Centered Main Identity Hero */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center pt-8 pb-2 lg:pt-10">
          <h1
            style={{fontSize: 'clamp(3.75rem, 8vw, 6.25rem)'}}
            className="font-nastaliq text-zinc-950 dark:text-zinc-50 leading-[1.55] text-balance"
          >
            محمد انس توحیدی
          </h1>

          {/* Subtle Ornamental Hairline Divider */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-3 w-48 my-3"
          >
            <span className="h-px flex-1 bg-stone-300 dark:bg-zinc-700" />
            <span className="text-emerald-800 dark:text-emerald-400 text-xs">
              ❖
            </span>
            <span className="h-px flex-1 bg-stone-300 dark:bg-zinc-700" />
          </div>

          <p className="font-nastaliq text-2xl sm:text-3xl text-emerald-900 dark:text-emerald-400 leading-[1.9]">
            خاکپائے علماء دیوبند
          </p>
        </div>
      </div>
    </section>
  );
}
