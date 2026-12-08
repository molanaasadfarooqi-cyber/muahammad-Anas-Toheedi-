import {useState} from 'react';
import {Download, ExternalLink, FileText} from 'lucide-react';

const PDF_PATH = '/assets/aistudio/Maulana_Qari_Hussain_Ali_Toheedi_45aa980d.pdf';
const PDF_TITLE =
  'فرزند حضرت توحیدی رح خطیب اسلام مجاہد ختم نبوّت داعی توحید و سنت حضرت مولنا حسین علی توحیدی رحمۃ اللہ علیہ';

const PDF_SECTIONS = [
  {
    heading: 'یومِ وصال اور اہلِ غزہ سے اظہارِ یکجہتی',
    body: '7 جون 2012ء کو چند روزہ علالت کے بعد منبر و محراب کی یہ شیر دل آواز ہمیشہ کے لیے خاموش ہو گئی۔ آپ خانقاہ حسینیہ خیابانِ سرسید میں آسودہ خاک ہیں۔ آج ان کا یومِ وصال عقیدت و احترام سے منایا جا رہا ہے۔ آپ کے بڑے صاحبزادے سجادہ نشین خانقاہ حسینیہ شریف پیر سید ثناء اللہ حسینی نے سالانہ دعائیہ تقریبات کو اہلِ غزہ سے منسوب کرنے کا اعلان کیا۔ بقائے اسلام کے لیے اہلِ غزہ کی قربانیاں فراموش ہوں گی نہ ہی رائیگاں جائیں گی۔ مولانا قاری حسین علی توحیدیؒ کا مشن بھی یہی تھا کہ جب دین آزمائش مانگے تو سب کچھ پیش کر دو، یہ ادا اللہ اور اس کے رسول ﷺ کو بہت پسند ہے۔',
  },
  {
    heading: 'خاندانی پسِ منظر اور تبلیغِ توحید',
    body: 'مولانا قاری حسین علی توحیدیؒ بہت بڑے دینی و علمی گھرانے سے تھے۔ والد مولانا عبدالستار توحیدیؒ اپنے وقت کے بڑے توحیدی مبلغین میں شامل تھے جنہوں نے اپنے دور میں توحید کا پرچم بلند کیا۔ حضرت توحیدیؒ نے اپنے والدِ محترم کے نقشِ قدم پر چلتے ہوئے عمومی طور پر خطۂ پوٹھوہار اور خاص طور پر راولپنڈی میں توحید کی تبلیغ کا فریضہ بڑے احسن طریقے سے انجام دیا۔ ماشاء اللہ رمضان المبارک میں پورا مہینہ فی سبیل اللہ افطاری و لنگر کا اہتمام ہوتا ہے؛ روزہ داروں کے لیے یہ سب فیض حضرت پیر حسین علی توحیدیؒ کا ہے۔',
  },
  {
    heading: 'اکابرینِ امت اور علمائے حق سے قلبی و دینی تعلق',
    body: 'آپ نے علمائے حق کے ساتھ کام کیا؛ مولانا سعید الرحمٰن قاسمی لاہوریؒ بھی ان کے ہم عصر رہے، ان علمائے کرام و روحانی شخصیات سے آپ کا قلبی تعلق رہا۔ آپ کا خواجہ خواجگان حضرت خواجہ خان محمدؒ آف کندیاں، شیخ الحدیث حضرت مولانا عبداللہ درخواستیؒ، حضرت مولانا پیر حافظ غلام حبیب نقشبندیؒ آف چکوال، حضرت پیر نفیس الحسن شاہؒ لاہور، حضرت مولانا عبدالرحمٰن اشرفیؒ جامعہ اشرفیہ لاہور، حضرت مولانا احمد علی لاہوریؒ، حضرت مولانا مفتی محمودؒ، حضرت شیخ القرآن مولانا غلام اللہ خانؒ، مولانا فضل الرحمٰن امیر جمعیت علمائے اسلام (ف)، حضرت مولانا سمیع الحق شہیدؒ اکوڑہ خٹک، حضرت مولانا سرفراز خان صفدرؒ، شیخ الحدیث حضرت مولانا قاضی خلیل الرحمٰن قریشیؒ، حضرت مولانا صوفی عبدالحمید سواتیؒ، حضرت مولانا عبیداللہؒ جامعہ اشرفیہ، شیخ الحدیث حضرت مولانا غلام غوث ہزارویؒ اور قاضی حسین احمدؒ امیر جماعتِ اسلامی سمیت جید علمائے کرام و اکابرینِ امت سے دینی و قلبی تعلق رہا۔',
  },
  {
    heading: 'مرکزی جامع مسجد مکی، جامعہ عربیہ اسلامیہ حسینیہ اور جانشین',
    body: 'دینی خدمات کے ساتھ آپ ہر وقت سماجی اور سیاسی کاموں میں پیش پیش رہتے۔ آپ نے 1982ء میں والد حضرت مولانا عبدالستار توحیدیؒ کے زیرِ سایہ مرکزی جامع مسجد مکی کی بنیاد ڈالی۔ اس دوران جید علمائے کرام مولانا پیر عبدالحفیظ مکیؒ، حضرت شیخ الحدیث مفتی ولی حسن ٹونکیؒ، حضرت مولانا محمد مکی حجازیؒ اس مرکز میں درس و تدریس کے فرائض انجام دیتے رہے۔ مرکزی جامع مسجد مکی سے متصل مدرسہ جامعہ عربیہ اسلامیہ حسینیہ آج تک ہزاروں طلبہ کو اپنی آغوش میں لیے خدمت کا سفر جاری رکھے ہوئے ہے، جہاں مولانا حسین علیؒ کے سب سے بڑے بیٹے قاری پیر ثناء اللہ الحسینی مرکزِ حسینیہ کے مہتمم ہیں اور خطابت و امامت کے فرائض سرانجام دے رہے ہیں۔ دوسرے صاحبزادے حضرت پیر قاری سمیع اللہ الحسینی مسجد و مدرسہ کی نظامت کے ساتھ ساتھ چکری روڈ میں واقع دینی ادارے کے سربراہ ہیں، جبکہ تیسرے اور سب سے چھوٹے صاحبزادے قاری عطاء الحسن اسی مرکز سے وابستہ ہیں۔ خانقاہ حسینیہ پیر سید ثناء اللہ حسینی کی زیرِ نگرانی اپنے فیوض و برکات معاشرے میں پھیلا رہی ہے۔',
  },
];

export function TributePdfSection() {
  const [viewMode, setViewMode] = useState<'pdf' | 'text'>('pdf');

  return (
    <section
      id="tribute"
      className="py-10 lg:py-14 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10 border-b border-zinc-200 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-[2]">
                رائے / خراجِ عقیدت · تحریر: منصور عبدالباری · 07 جون 2024ء
              </div>

              <h2 className="font-nastaliq text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 leading-[2] text-balance">
                {PDF_TITLE}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="tablist"
                aria-label={PDF_TITLE}
                className="inline-flex items-center p-1 bg-zinc-100 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'pdf'}
                  onClick={() => setViewMode('pdf')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'pdf'
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  پی ڈی ایف دیکھیں
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'text'}
                  onClick={() => setViewMode('text')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'text'
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  تحریری متن پڑھیں
                </button>
              </div>

              <a
                href={PDF_PATH}
                download="Mujahid_Khatm_e_Nabuwwat_Maulana_Hussain_Ali_Toheedi.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors duration-150 leading-[1.8] whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>پی ڈی ایف ڈاؤن لوڈ</span>
              </a>
            </div>
          </div>

          {viewMode === 'pdf' ? (
            <div className="bg-zinc-100 dark:bg-zinc-950 p-4 sm:p-6 space-y-4">
              <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <iframe
                  src={`${PDF_PATH}#view=FitH`}
                  title={PDF_TITLE}
                  className="w-full h-[560px] sm:h-[740px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 px-1">
                <div className="flex items-center gap-2 leading-[1.9]">
                  <FileText className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{PDF_TITLE}</span>
                </div>

                <a
                  href={PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400 underline-offset-8 hover:underline leading-[1.9]"
                >
                  <span>نئی ونڈو میں کھولیں</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              <p className="text-lg sm:text-xl text-zinc-900 dark:text-zinc-100 leading-[2.1] bg-[#F8F8F6] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 sm:p-6">
                بارہ برس قبل آج کے دن راولپنڈی میں ایسی ہستی کی جدائی ہوئی جس کی گرجدار آواز سے باطل لرزہ بر اندام ہوا کرتا تھا۔ خطیبِ اسلام، پیرِ طریقت اور روحِ رواں تحریکِ تحفظِ ناموسِ رسالت مولانا قاری حسین علی توحیدیؒ ہر حیثیت میں رسول اللہ ﷺ کی عظمت و شوکت اور اسلامی اقدار کے فروغ میں نمایاں رہے۔
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {PDF_SECTIONS.map((section, idx) => (
                  <article key={section.heading} className="space-y-3">
                    <h3 className="text-xl sm:text-2xl text-zinc-950 dark:text-zinc-50 flex items-baseline gap-2.5 leading-[1.9]">
                      <span className="font-mono-num text-xs text-zinc-400 dark:text-zinc-500">
                        0{idx + 1}.
                      </span>
                      <span>{section.heading}</span>
                    </h3>
                    <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-[2.15]">
                      {section.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
