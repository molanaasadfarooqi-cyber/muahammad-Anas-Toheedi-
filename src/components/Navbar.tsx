import {useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({theme, onToggleTheme}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {href: '#top', label: 'صفحۂ اول'},
    {href: '#biography', label: 'تعارف و سوانح'},
    {href: '#tribute', label: 'تذکرہ حضرت توحیدیؒ'},
    {href: '#elders', label: 'موجودہ حضرات'},
    {href: '#contact', label: 'رابطہ'},
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/92 dark:bg-zinc-950/92 backdrop-blur-md border-b border-stone-200/90 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 sm:gap-5">
        {/* Zone 1: Urdu Brand Wordmark */}
        <a
          href="#top"
          className="font-nastaliq text-xl sm:text-2xl lg:text-3xl font-bold text-zinc-950 dark:text-zinc-50 leading-[1.75] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded-sm"
        >
          محمد انس توحیدی
        </a>

        {/* Zone 2: Center Nav Links + Light/Dark Mode Toggle between Urdu & English Names */}
        <div className="flex items-center justify-center gap-4 lg:gap-6">
          <nav
            aria-label="بنیادی مینو"
            className="hidden lg:flex items-center gap-6 text-sm sm:text-base font-medium text-stone-600 dark:text-zinc-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-emerald-900 dark:hover:text-emerald-400 underline-offset-8 hover:underline transition-colors duration-150 leading-[1.9] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-emerald-700/40 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 shrink-0 text-emerald-800" strokeWidth={1.75} />
                <span>تاریک موڈ</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 shrink-0 text-amber-400" strokeWidth={1.75} />
                <span>روشن موڈ</span>
              </>
            )}
          </button>
        </div>

        {/* Zone 3: English Brand Name on the Opposite Side + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#top"
            dir="ltr"
            className="hidden sm:inline-block font-sans text-sm sm:text-base font-semibold tracking-tight text-emerald-900 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
          >
            Muhammad Anas Toheedi
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'بند کریں' : 'مینو'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-stone-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950 px-6 py-4 space-y-3">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:text-emerald-900 dark:hover:text-emerald-400 leading-[1.9]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div
            dir="ltr"
            className="pt-2 border-t border-stone-200 dark:border-zinc-800 font-sans text-sm font-semibold text-emerald-900 dark:text-emerald-400 sm:hidden"
          >
            Muhammad Anas Toheedi
          </div>
        </div>
      )}
    </header>
  );
}
