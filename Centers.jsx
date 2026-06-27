import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

export default function Centers() {
  return (
    <section id="centers" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle subtitle="سجّل من أقرب مركز إليك أو إلكترونياً">مراكز التسجيل والوكلاء</SectionTitle>

        <div className="grid gap-6 sm:grid-cols-3">
          {siteData.centers.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl border-2 border-brand-sky/40 bg-brand-sky/10 p-7 text-center transition hover:border-brand-teal hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal text-2xl text-white">
                📍
              </div>
              <h3 className="text-xl font-bold text-brand-teal">{c.city}</h3>
              <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href={siteData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-brand-teal !text-white">
            تواصل للتسجيل
          </a>
        </div>
      </div>
    </section>
  );
}
