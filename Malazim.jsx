import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

export default function Malazim() {
  const { malazim } = siteData;
  return (
    <section id="malazim" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle subtitle={malazim.subtitle}>{malazim.title}</SectionTitle>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {malazim.items.map((m, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-brand-sky/10 p-6 shadow-sm transition-all hover:border-brand-teal hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal text-2xl text-white transition group-hover:bg-brand-gold group-hover:text-brand-tealDark">
                📘
              </div>
              <h3 className="text-lg font-bold text-brand-teal">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
