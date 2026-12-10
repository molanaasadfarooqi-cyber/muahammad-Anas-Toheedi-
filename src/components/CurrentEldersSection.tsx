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
    role: 'خطیب جامع مسجد مکی راولپنڈی',
  },
];

export function CurrentEldersSection() {
  return (
    <section
      id="elders"
      className="py-10 lg:py-14 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="bg-emerald-800 dark:bg-emerald-900 text-white px-6 sm:px-10 py-5 sm:py-6 text-center">
            <h2 className="font-nastaliq text-2xl sm:text-3xl leading-[1.9] text-balance">
              خانوادہ توحیدی کے موجودہ حضرات
            </h2>
          </div>

          <div className="p-6 sm:p-10 flex flex-col gap-5">
            {CURRENT_ELDERS.map((elder) => (
              <article
                key={elder.number}
                className="rounded-xl bg-[#F8F8F6] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-7 flex items-start gap-4"
              >
                <span
                  aria-hidden="true"
                  className="font-nastaliq text-2xl sm:text-3xl text-emerald-800 dark:text-emerald-400 leading-[1.6] shrink-0"
                >
                  {elder.number}.
                </span>
                <div className="space-y-2">
                  <p className="font-nastaliq text-xl sm:text-2xl text-zinc-950 dark:text-zinc-50 leading-[2.1]">
                    {elder.title}
                  </p>
                  <p className="font-nastaliq text-lg sm:text-xl text-emerald-800 dark:text-emerald-400 leading-[1.9]">
                    {elder.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
