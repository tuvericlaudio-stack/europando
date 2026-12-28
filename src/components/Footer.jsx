import { InstagramLink } from "./Instagram";
import BrandLogo from "./BrandLogo";
import { siteConfig } from "../config/site";
import { Link } from "react-router-dom";

const NAVIGATION_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/destinazioni/", label: "Guide" },
  { to: "/articoli/", label: "Racconti" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071729] text-white">
      <div className="mx-auto max-w-7xl px-5 py-7 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <Link to="/" className="brand-footer-link" aria-label="Vai alla homepage di Europando">
            <BrandLogo variant="footer" lazy />
          </Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1" aria-label="Navigazione nel footer">
            {NAVIGATION_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="inline-flex min-h-11 items-center text-sm font-bold text-white/75 hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <InstagramLink className="bg-white px-4 py-2.5 text-sm text-[#852053] transition hover:bg-[#fce7f3] focus-visible:ring-[#a82868]">
            {siteConfig.instagramHandle}
          </InstagramLink>
        </div>
        <p className="mt-4 border-t border-white/10 pt-4 text-xs text-white/55">© {currentYear} Europando</p>
      </div>
    </footer>
  );
}
