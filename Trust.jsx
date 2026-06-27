import { siteData } from "../app/data";

export default function Trust() {
  return (
    <section className="bg-brand-teal py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.trust.map((t, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-extrabold text-brand-gold sm:text-4xl">{t.stat}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">{t.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
