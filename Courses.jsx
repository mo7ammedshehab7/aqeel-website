import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

export default function Courses() {
  return (
    <section id="courses" className="bg-gray-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle subtitle="اختر الدورة التي تناسبك وابدأ طريقك نحو التفوّق">الدورات</SectionTitle>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.courses.map((c) => (
            <div
              key={c.id}
              className={`relative flex flex-col rounded-2xl p-6 shadow-md transition-all hover:-translate-y-2 hover:shadow-xl ${
                c.featured
                  ? "bg-brand-gradient text-white ring-2 ring-brand-gold"
                  : "bg-white text-gray-800"
              }`}
            >
              {/* شارة الأكثر طلباً للدورة المميزة */}
              {c.featured && (
                <span className="absolute -top-3 right-1/2 translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-brand-tealDark">
                  الأكثر تميّزاً
                </span>
              )}
              <h3 className={`text-xl font-bold ${c.featured ? "text-brand-gold" : "text-brand-teal"}`}>
                {c.name}
              </h3>
              <p className={`mt-3 flex-grow text-sm leading-relaxed ${c.featured ? "text-white/90" : "text-gray-600"}`}>
                {c.desc}
              </p>
              <ul className="mt-4 space-y-2">
                {c.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className={c.featured ? "text-brand-gold" : "text-brand-blue"}>✦</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={siteData.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 rounded-xl py-3 text-center font-bold transition ${
                  c.featured
                    ? "bg-brand-gold text-brand-tealDark hover:scale-105"
                    : "bg-brand-teal text-white hover:bg-brand-tealDark"
                }`}
              >
                تفاصيل أكثر
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
