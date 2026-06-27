"use client";
import { useState, useEffect } from "react";
import Logo from "./Logo";
import { siteData } from "../app/data";

// روابط القائمة — عدّل النصوص أو الروابط هنا
const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "عن الأستاذ", href: "#about" },
  { label: "الدورات", href: "#courses" },
  { label: "الملازم", href: "#malazim" },
  { label: "الدليل القاطع", href: "#proof" },
  { label: "آراء الطلاب", href: "#testimonials" },
  { label: "التواصل", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-brand-teal shadow-lg" : "bg-brand-teal/90 backdrop-blur"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* الشعار + الاسم */}
        <a href="#hero" className="flex items-center gap-3">
          <Logo className="h-11 w-11" />
          <span className="text-lg font-bold text-white sm:text-xl">{siteData.brandName}</span>
        </a>

        {/* روابط سطح المكتب */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={siteData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary mr-2 !py-2.5 !px-5">
              احجز الآن
            </a>
          </li>
        </ul>

        {/* زر القائمة للموبايل */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white lg:hidden"
          aria-label="القائمة"
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </nav>

      {/* قائمة الموبايل المنسدلة */}
      {open && (
        <div className="border-t border-white/10 bg-brand-teal lg:hidden">
          <ul className="flex flex-col px-4 py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 font-medium text-white/90 transition hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a href={siteData.contact.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary w-full">
                احجز الآن
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
