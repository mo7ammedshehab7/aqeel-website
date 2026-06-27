import Logo from "./Logo";
import { siteData } from "../app/data";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-brand-gradient pt-28 pb-20 sm:pt-32 sm:pb-28">
      {/* طبقة النمط الزخرفي */}
      <div className="pattern-overlay absolute inset-0 opacity-40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* النص */}
        <div className="text-center lg:text-right">
          <span className="mb-5 inline-block rounded-full bg-brand-gold/20 px-4 py-1.5 text-sm font-semibold text-brand-gold ring-1 ring-brand-gold/40">
            {siteData.slogan}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            طريقك للتفوّق في اللغة العربية
            <span className="block text-brand-gold">يبدأ من هنا</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg lg:mx-0">
            مع {siteData.brandName}، تعلّم عربي السادس بطريقة واضحة، مرتبة، ومبنية على خبرة ونتائج.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a href={siteData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
              احجز الآن
            </a>
            <a href="#courses" className="btn-outline w-full sm:w-auto">
              شاهد الدورات
            </a>
          </div>
        </div>

        {/* صورة الأستاذ */}
        <div className="relative flex justify-center">
          <div className="absolute -inset-4 rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border-4 border-white/20 bg-white/5 shadow-2xl">
            {/* صورة الأستاذ — استبدلها من app/data.js (teacherImage) */}
            <img
              src={siteData.teacherImage}
              alt={siteData.brandName}
              className="h-[420px] w-[320px] object-cover object-top sm:h-[480px] sm:w-[360px]"
            />
          </div>
          {/* شعار صغير عائم */}
          <div className="absolute -bottom-5 right-6 rounded-2xl bg-white p-2 shadow-xl">
            <Logo className="h-16 w-16" />
          </div>
        </div>
      </div>
    </section>
  );
}
