import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

// أيقونات SVG بسيطة لقنوات التواصل
const channels = (c) => [
  { label: "اتصل بنا", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}`, icon: "📞" },
  { label: "واتساب", value: "راسلنا الآن", href: c.whatsapp, icon: "💬" },
  { label: "تيليگرام", value: "قناتنا", href: c.telegram, icon: "✈️" },
  { label: "إنستغرام", value: "تابعنا", href: c.instagram, icon: "📷" },
  { label: "موقع المعهد", value: "زيارة الموقع", href: c.instituteSite, icon: "🌐" },
];

export default function Contact() {
  const { contact } = siteData;
  return (
    <section id="contact" className="relative overflow-hidden bg-brand-gradient py-20 sm:py-24">
      <div className="pattern-overlay absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <SectionTitle light subtitle="تواصل معنا عبر أي قناة وسنرد عليك بأسرع وقت">
          تواصل معنا
        </SectionTitle>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels(contact).map((ch, i) => (
            <a
              key={i}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/20"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold text-2xl">
                {ch.icon}
              </span>
              <div>
                <div className="font-bold text-white">{ch.label}</div>
                <div className="text-sm text-white/80">{ch.value}</div>
              </div>
            </a>
          ))}
          {/* الموقع الجغرافي */}
          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold text-2xl">📍</span>
            <div>
              <div className="font-bold text-white">الموقع</div>
              <div className="text-sm text-white/80">{contact.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
