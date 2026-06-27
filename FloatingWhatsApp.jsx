import { siteData } from "../app/data";

// زر واتساب عائم ثابت — يظهر دائماً أسفل الشاشة
export default function FloatingWhatsApp() {
  return (
    <a
      href={siteData.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-xl transition hover:scale-110"
    >
      💬
    </a>
  );
}
