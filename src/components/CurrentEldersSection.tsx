const CURRENT_ELDERS = [
  {
    number: '١',
    title: 'فرزند حضرت توحیدی رح ولي کامل حضرت مولنا رشید احمد توحیدی صاحب دامت برکاتہم العالیہ',
    role: 'خطیب جامع مسجد حنفیہ راولپنڈی',
  },
  {
    number: '٢',
    title: 'خطیب اہلسنت حضرت مولانا قاسم توحیدی صاحب دامت برکاتہم العالیہ',
    role: 'مدیر جامع صدیق اکبر رض قاسم آباد راولپنڈی',
  },
  {
    number: '٣',
    title: 'خطیب ابن خطیب حضرت مولانا پیر ثناءاللہ حسینی صاحب دامت برکاتہم',
    role: 'خطیب جامع مسجد مکی خیابان سرسید راولپنڈی',
  },
];

export function CurrentEldersSection() {
  return (
    <section
      id="elders"
      className="py-10 lg:py-14 border-t border-stone-200/90 dark:border-zinc-800"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-6">
        <div className="rounded-2xl bg-emerald-900 dark:bg-emerald-950 text-white px-6 sm:px-10 py-5 sm:py-6 text-center border border-emerald-950/20 dark:border-emerald-800">
          <h2 className="font-nastaliq text-2xl sm:text-3xl leading-[1.9] text-balance">
            خانوادہ توحیدی کے موجودہ حضرات
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {CURRENT_ELDERS.map((elder) => (
            <article
              key={elder.number}
              className="rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200/90 dark:border-zinc-800 p-6 sm:p-8 flex items-start gap-5 transition-colors hover:border-emerald-800/30 dark:hover:border-emerald-700/40"
            >
              <span
                aria-hidden="true"
                className="font-nastaliq text-2xl sm:text-3xl text-emerald-900 dark:text-emerald-400 leading-[1.6] shrink-0"
              >
                {elder.number}.
              </span>
              <div className="space-y-2">
                <p className="font-nastaliq text-xl sm:text-2xl text-zinc-950 dark:text-zinc-50 leading-[2.1]">
                  {elder.title}
                </p>
                <p className="font-nastaliq text-lg sm:text-xl text-emerald-900 dark:text-emerald-400 leading-[1.9]">
                  {elder.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
