import {useState} from 'react';
import {Download, Menu, X} from 'lucide-react';

const PDF_PATH = '/assets/aistudio/Maulana_Qari_Hussain_Ali_Toheedi_45aa980d.pdf';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {href: '#top', label: 'صفحۂ اول'},
    {href: '#biography', label: 'تعارف و سوانح'},
    {href: '#tribute', label: 'پی ڈی ایف'},
    {href: '#contact', label: 'رابطہ'},
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-nastaliq text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 leading-[1.75] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-sm"
        >
          محمد انس توحیدی
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="بنیادی مینو"
          className="hidden md:flex items-center gap-7 text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-950 dark:hover:text-white underline-offset-8 hover:underline transition-colors duration-150 leading-[1.9] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PDF_PATH}
            download="Mujahid_Khatm_e_Nabuwwat_Maulana_Hussain_Ali_Toheedi.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>ڈاؤن لوڈ پی ڈی ایف</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'بند کریں' : 'مینو'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-[#F8F8F6] dark:bg-zinc-950 px-6 py-4 space-y-3">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white leading-[1.9]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={PDF_PATH}
            download="Mujahid_Khatm_e_Nabuwwat_Maulana_Hussain_Ali_Toheedi.pdf"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors leading-[1.8]"
          >
            <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>ڈاؤن لوڈ پی ڈی ایف</span>
          </a>
        </div>
      )}
    </header>
  );
}
