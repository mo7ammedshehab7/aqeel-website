// عنوان قسم موحّد — يُستخدم في كل الأقسام
export default function SectionTitle({ children, subtitle, light = false }) {
  return (
    <div className="mb-12 text-center">
      <h2 className={`text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-brand-teal"}`}>
        {children}
      </h2>
      <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-brand-gold" />
      {subtitle && (
        <p className={`mx-auto mt-4 max-w-2xl text-base ${light ? "text-white/80" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
