import Logo from "./Logo";
import { siteData } from "../app/data";

export default function Footer() {
  return (
    <footer className="bg-brand-tealDark py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <Logo className="h-16 w-16" />
          <div className="text-xl font-bold text-white">{siteData.brandName}</div>
          <p className="text-sm text-brand-sky">{siteData.slogan}</p>
          <div className="mt-2 h-px w-full max-w-xs bg-white/15" />
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {siteData.brandName} — جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
