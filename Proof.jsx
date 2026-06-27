import { siteData } from "../app/data";

export default function Proof() {
  const { proof, contact } = siteData;
  return (
    <section id="proof" className="relative overflow-hidden bg-brand-tealDark py-20 sm:py-28">
      <div className="pattern-overlay absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        {/* العنوان القوي */}
        <p className="text-lg font-medium text-brand-sky sm:text-xl">{proof.headline}</p>
        <h2 className="mt-2 text-4xl font-extrabold text-brand-gold sm:text-5xl">{proof.title}</h2>
        <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-brand-gold" />

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/90">{proof.desc}</p>

        {/* الخطوات */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {proof.steps.map((s, i) => (
            <div key={i} className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-2xl font-extrabold text-brand-tealDark">
                {s.num}
              </div>
              <p className="text-base font-medium text-white">{s.text}</p>
            </div>
          ))}
        </div>

        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary mt-12">
          اطلب الدليل القاطع
        </a>
      </div>
    </section>
  );
}
