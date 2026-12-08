const BIOGRAPHY_ENTRIES = [
  {
    heading: 'خاندان و پیدائش:',
    body: 'آپ 1917ء میں خطۂ پوٹھوہار کے معروف علمی گاؤں چونترہ (ضلع راولپنڈی) میں جید عالمِ دین حکیم قاضی غلام ربانیؒ کے گھر پیدا ہوئے۔ آپ کا تعلق قطب شاہی اعوان خاندان سے تھا اور آپ کے دادا مولانا قاضی فیض احمدؒ بھی اپنے دور کے نامور عالمِ دین تھے۔',
  },
  {
    heading: 'تعلیم و تربیت:',
    body: 'ابتدائی عصری تعلیم موضع چکری اور صرف و نحو گھر میں حاصل کرنے کے بعد تحصیل پنڈی گھیب (موضع ملہووالی) میں مولانا نور محمدؒ (شاگردِ علامہ انور شاہ کشمیریؒ) سے علم حاصل کیا۔ دورۂ حدیث سہارنپور و ڈھابیل (ہندوستان) میں شیخ الحدیث مولانا محمد زکریا کاندھلویؒ، علامہ سید محمد یوسف بنوریؒ، مولانا عبدالرحمن کاملپوریؒ اور علامہ شبیر احمد عثمانیؒ جیسے اکابرین سے مکمل کیا۔ آپ شیخ الاسلام مولانا سید حسین احمد مدنیؒ کے دستِ حق پرست پر بیعت تھے۔',
  },
  {
    heading: 'دینی و علمی ورثہ (اولادِ امجاد):',
    body: 'آپ دینی تعلیم کو دنیاوی تعلیم پر فوقیت دیتے تھے، چنانچہ آپ نے اپنی تمام اولاد کو قرآن و حدیث کے نور سے منور کیا۔ آپ کے صاحبزادگان—جن میں مولانا محمود الحسن توحیدیؒ، مولانا قاری حسین علی توحیدیؒ، مولانا ابوبکر توحیدی، مولانا عمر فاروق توحیدی، مولانا عبدالغفار توحیدی اور مولانا اسحق توحیدی سمیت دیگر اہلِ خانہ شامل ہیں—سب نے آپ کی دعاؤں اور تربیت کے زیرِ سایہ زندگی بھر مساجد و مدارس کے ذریعے دینِ متین کی گراں قدر خدمات انجام دیں۔ راولپنڈی کے ٹرنک بازار میں تین روزہ سالانہ "سیرت النبی ﷺ کانفرنس" کا انعقاد بھی آپ کا یادگار کارنامہ ہے۔',
  },
  {
    heading: 'سیاسی و تحریکی خدمات:',
    body: 'آپ شیخ القرآن مولانا غلام اللہ خانؒ کے قریبی رفیق تھے۔ قیامِ پاکستان کے بعد مولانا احمد علی لاہوریؒ، مفتی محمودؒ، مولانا عبداللہ درخواستیؒ اور مولانا غلام غوث ہزارویؒ کی رفاقت میں جمعیۃ علمائے اسلام راولپنڈی کے ضلعی امیر اور مرکزی مجلسِ شوریٰ کے رکن رہے۔ آپ نے 1953ء اور 1974ء کی تحریکاتِ ختمِ نبوت میں صفِ اول کا کردار ادا کیا اور قید و بند کی صعوبتیں برداشت کیں۔',
  },
  {
    heading: 'وفات و تدفین:',
    body: 'آپ نے شدید علالت کے باوجود جامع مسجد حنفیہ میں زندگی کا آخری جمعہ پڑھایا اور 17 اگست 1992ء بروز ہفتہ فجر کی نماز باجماعت ادا کرنے کے بعد خالقِ حقیقی سے جا ملے۔ آپ کی وصیت کے مطابق بڑے صاحبزادے مولانا محمود الحسن توحیدیؒ نے لیاقت باغ راولپنڈی میں تاریخی نمازِ جنازہ پڑھائی۔',
  },
];

export function BiographySection() {
  return (
    <section
      id="biography"
      className="py-10 lg:py-14 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          {/* Green Background Header Banner */}
          <div className="bg-emerald-800 dark:bg-emerald-900 text-white px-6 sm:px-10 py-6 sm:py-8 text-center">
            <h2 className="font-nastaliq text-2xl sm:text-3xl lg:text-4xl leading-[1.9] text-balance">
              مختصر تعارف خانوادہ توحیدی و حضرت توحیدی
            </h2>
          </div>

          {/* Biography Content */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Bismillah & Biography Title */}
            <div className="text-center space-y-3 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <p className="font-nastaliq text-2xl sm:text-3xl text-emerald-800 dark:text-emerald-400 leading-[2]">
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>

              <h3 className="font-nastaliq text-2xl sm:text-3xl text-zinc-950 dark:text-zinc-50 leading-[1.95]">
                سوانح حیات: حضرت مولانا عبدالستار توحیدیؒ
              </h3>

              <p className="font-nastaliq text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-[1.9]">
                (امام و خطیب جامع مسجد حنفیہ، چوک نیا محلہ راولپنڈی)
              </p>
            </div>

            {/* Structured Subsections */}
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {BIOGRAPHY_ENTRIES.map((item) => (
                <article
                  key={item.heading}
                  className="py-6 first:pt-0 last:pb-0 space-y-2.5"
                >
                  <h4 className="font-nastaliq text-xl sm:text-2xl text-emerald-800 dark:text-emerald-400 leading-[1.9]">
                    {item.heading}
                  </h4>
                  <p className="font-nastaliq text-base sm:text-lg text-zinc-800 dark:text-zinc-200 leading-[2.2]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            {/* Closing Note */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <p className="font-nastaliq text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-[2.1] bg-[#F8F8F6] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 sm:p-6">
                حضرت مولانا عبدالستار توحیدیؒ کی دینی، ملی اور علمی خدمات ایک وسیع باب ہیں، جن کا یہ مختصر تذکرہ بطورِ یادگار پیش کیا گیا ہے۔
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
