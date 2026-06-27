/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ===== ألوان الهوية الرسمية (من ملف البراند) =====
        brand: {
          teal: "#006778",     // الفيروزي الأساسي (Primary)
          tealDark: "#00525f", // فيروزي غامق للخلفيات
          blue: "#148dcf",     // الأزرق
          sky: "#a3d9f6",      // الأزرق الفاتح
          gold: "#f4d70e",     // الذهبي
          goldDark: "#d4b800", // ذهبي غامق
        },
      },
      fontFamily: {
        // الخط العربي الأساسي للموقع
        arabic: ["Tajawal", "Cairo", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #006778 0%, #00525f 100%)",
      },
    },
  },
  plugins: [],
};
