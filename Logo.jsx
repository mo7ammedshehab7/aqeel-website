export default function Logo({ className = "h-12 w-12" }) {
  return (
    <img
      src="/images/logo.png"
      alt="شعار الأستاذ عقيل الزبيدي"
      className={`${className} object-contain`}
    />
  );
}