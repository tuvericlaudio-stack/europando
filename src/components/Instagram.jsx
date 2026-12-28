import { siteConfig } from "../config/site";
import BrandLogo from "./BrandLogo";

export function InstagramLink({ children = "Seguici su Instagram", className = "" }) {
  return (
    <a
      href={siteConfig.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-bold focus-visible:ring-2 focus-visible:ring-offset-2 ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
      {children}
    </a>
  );
}

export function InstagramFollow() {
  return (
    <section className="flex flex-col gap-5 rounded-[1.4rem] border border-[#e6ded1] bg-[#fffefa] p-5 lg:flex-row lg:items-center lg:justify-between sm:p-7">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <BrandLogo variant="signature" alt="" lazy />
        <div>
          <h2 className="text-xl font-black tracking-tight text-[#0d2c59]">Seguici nei nostri prossimi viaggi</h2>
          <p className="mt-2 text-sm leading-6 text-[#58687a]">
            Raccontiamo i nostri viaggi prima di tutto su Instagram. Su Europando.it ritrovi le guide complete. Ci trovi come {siteConfig.instagramHandle}.
          </p>
        </div>
      </div>
      <InstagramLink className="shrink-0 bg-[#a82868] px-5 py-3 text-sm text-white transition hover:bg-[#852053] focus-visible:ring-[#a82868]" />
    </section>
  );
}
