import SectionTitle from "./SectionTitle";
import { siteData } from "../app/data";

export default function About() {
  const { about, teacherImage, brandName } = siteData;
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle>{about.title}</SectionTitle>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* الصورة */}
          <div className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 rounded-3xl bg-brand-sky/40" />
              <img
                src={teacherImage}
                alt={brandName}
                className="relative h-[440px] w-full rounded-3xl object-cover object-top shadow-xl"
              />
            </div>
          </div>

          {/* النص */}
          <div className="order-1 lg:order-2">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="mb-4 text-lg leading-relaxed text-gray-700">
                {p}
              </p>
            ))}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl bg-brand-sky/20 p-3">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-teal text-white">
                    ✓
                  </span>
                  <span className="font-medium text-brand-tealDark">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
