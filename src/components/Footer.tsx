import {Phone} from 'lucide-react';

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-zinc-200 dark:border-zinc-800 py-8"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-nastaliq text-xl text-zinc-950 dark:text-zinc-50 leading-[1.8]">
            محمد انس توحیدی
          </span>
          <span aria-hidden="true" className="text-zinc-400">
            ·
          </span>
          <span className="font-nastaliq text-lg leading-[1.8]">
            خاکپائے علماء دیوبند
          </span>
        </div>

        <a
          href="tel:03159282595"
          className="inline-flex items-center gap-2 text-base sm:text-lg text-zinc-900 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors leading-[1.8]"
        >
          <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} />
          <span className="font-nastaliq">رابطہ:</span>
          <span dir="ltr" className="font-mono-num text-sm sm:text-base font-medium">
            03159282595
          </span>
        </a>
      </div>
    </footer>
  );
}
