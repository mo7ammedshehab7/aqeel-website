// =====================================================================
//  الصفحة الرئيسية — تجمع كل أقسام الموقع بالترتيب
//  لإضافة أو حذف قسم: علّق/أزل السطر المناسب أدناه
// =====================================================================
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Courses from "../components/Courses";
import Malazim from "../components/Malazim";
import Proof from "../components/Proof";
import Trust from "../components/Trust";
import Testimonials from "../components/Testimonials";
import Centers from "../components/Centers";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />          {/* 1. القسم الرئيسي */}
      <About />         {/* 2. عن الأستاذ */}
      <Courses />       {/* 3. الدورات */}
      <Malazim />       {/* 4. الملازم */}
      <Proof />         {/* 5. الدليل القاطع */}
      <Trust />         {/* 6. النتائج والثقة */}
      <Testimonials />  {/* 7. آراء الطلاب */}
      <Centers />       {/* 8. مراكز التسجيل */}
      <FAQ />           {/* 9. الأسئلة الشائعة */}
      <Contact />       {/* 10. التواصل */}
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
