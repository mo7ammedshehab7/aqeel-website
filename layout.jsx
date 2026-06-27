import "./globals.css";

export const metadata = {
  title: "معهد الأستاذ عقيل الزبيدي",
  description: "الموقع الرسمي لمعهد الأستاذ عقيل الزبيدي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}