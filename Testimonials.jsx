import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle subtitle="ماذا قال الطلاب وأولياء الأمور عن تجربتهم">آراء الطلاب</SectionTitle>

        <div className="grid gap-6 sm:grid-cols-2">
          {siteData.testimonials.map((t, i) => (
            <div key={i} className="relative rounded-2xl bg-white p-7 shadow-md">
              <span className="absolute left-6 top-4 text-5xl leading-none text-brand-sky/60">”</span>
              <p className="relative text-lg leading-relaxed text-gray-700">{t.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal font-bold text-white">
                  ع
                </div>
                <span className="text-sm font-semibold text-brand-teal">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
