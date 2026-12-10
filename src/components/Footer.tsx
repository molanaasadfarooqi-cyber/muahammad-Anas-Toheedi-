import {MapPin, Phone} from 'lucide-react';

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-stone-200/90 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 py-9"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-6">
        <div className="pb-5 border-b border-stone-200/80 dark:border-zinc-800 text-center">
          <p className="font-nastaliq text-xl sm:text-2xl text-emerald-900 dark:text-emerald-400 leading-[2]">
            دعاگو و دعاجو احقر محمد انس توحیدی
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-sm sm:text-base text-stone-600 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-nastaliq text-2xl text-zinc-950 dark:text-zinc-50 leading-[1.8]">
              محمد انس توحیدی
            </span>
            <span aria-hidden="true" className="text-stone-400">
              ·
            </span>
            <span className="font-nastaliq text-lg text-emerald-900 dark:text-emerald-400 leading-[1.8]">
              خاکپائے علماء دیوبند
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-7">
            <a
              href="tel:03159282595"
              className="inline-flex items-center gap-2 text-base sm:text-lg text-zinc-900 dark:text-zinc-100 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors leading-[1.8]"
            >
              <Phone className="w-4 h-4 shrink-0 text-emerald-800 dark:text-emerald-400" strokeWidth={1.75} />
              <span className="font-nastaliq">رابطہ:</span>
              <span dir="ltr" className="font-mono-num text-sm sm:text-base font-medium">
                03159282595
              </span>
            </a>

            <div className="inline-flex items-start sm:items-center gap-2 text-base sm:text-lg text-zinc-900 dark:text-zinc-100 leading-[1.9]">
              <MapPin className="w-4 h-4 shrink-0 mt-1.5 sm:mt-0 text-emerald-800 dark:text-emerald-400" strokeWidth={1.75} />
              <span className="font-nastaliq">
                پتہ: جامعہ مسجد عثمانیہ، محلہ عثمانیہ، ترنول، اسلام آباد۔
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
