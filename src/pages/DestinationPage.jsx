import { InstagramFollow } from "../components/Instagram";
import { imageProps } from "../utils/images";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Icon = ({ name, className = "h-5 w-5" }) => {
  const common = {
    "aria-hidden": "true",
    viewBox: "0 0 24 24",
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (name === "pdf") {
    return <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M12 11v6m-3-3 3 3 3-3" /></svg>;
  }

  if (name === "map") {
    return <svg {...common}><path d="m3 6 5-2 8 3 5-2v13l-5 2-8-3-5 2Z" /><path d="M8 4v13" /><path d="M16 7v13" /></svg>;
  }

  if (name === "camera") {
    return <svg {...common}><path d="M4 7h3l1.5-2h7L17 7h3v11H4Z" /><circle cx="12" cy="12.5" r="3.5" /></svg>;
  }

  if (name === "food") {
    return <svg {...common}><path d="M7 3v8" /><path d="M4.5 3v5a2.5 2.5 0 0 0 5 0V3" /><path d="M7 11v10" /><path d="M16 3v18" /><path d="M16 3c3 2 3 7 0 9" /></svg>;
  }

  if (name === "bus") {
    return <svg {...common}><rect x="5" y="3" width="14" height="15" rx="3" /><path d="M8 7h8" /><path d="M7 12h10" /><circle cx="8.5" cy="18.5" r="1.5" /><circle cx="15.5" cy="18.5" r="1.5" /></svg>;
  }

  if (name === "coins") {
    return <svg {...common}><ellipse cx="9" cy="7" rx="5" ry="2.5" /><path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" /><path d="M10 14c.7 1.1 2.5 1.8 4.5 1.8 2.8 0 5-1.1 5-2.5v-4" /><ellipse cx="14.5" cy="9.3" rx="5" ry="2.5" /></svg>;
  }

  if (name === "tip") {
    return <svg {...common}><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.2 14.5A6 6 0 1 1 15.8 14.5c-1 .8-1.8 1.8-1.8 3.5h-4c0-1.7-.8-2.7-1.8-3.5Z" /></svg>;
  }

  return <svg {...common}><path d="M12 3v18" /><path d="M3 12h18" /></svg>;
};

function AnchorTab({ href, icon, label }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-black text-[#20304d] transition hover:bg-[#f1e9d8] hover:text-[#194d79]"
    >
      <Icon name={icon} className="h-5 w-5" />
      {label}
    </a>
  );
}

function InfoCard({ icon, title, children, id }) {
  return (
    <section
      id={id}
      className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] rounded-[1.5rem] border border-[#e6ded1] bg-[#fffefa] p-5 shadow-[0_8px_28px_rgba(20,50,90,0.04)] md:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1e9d8] text-[#194d79]">
          <Icon name={icon} />
        </span>
        <h2 className="text-xl font-black tracking-[-0.025em] text-[#173c60]">
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={`${item}-${index}`} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#194d79]" />
          <p className="text-sm leading-6 text-[#58667a]">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function DestinationPage({ logoSrc, destination }) {
  const hasItinerary = Array.isArray(destination.itineraryDays) && destination.itineraryDays.length > 0;
  const hasPracticalInfo = Boolean(destination.practicalInfo);
  const hasFoodGuide = Boolean(destination.foodGuide);
  const hasGallery = Array.isArray(destination.gallery) && destination.gallery.length > 0;
  const country = destination.country ?? destination.tag ?? "";
  const allPlaces = hasItinerary
    ? [...new Set(destination.itineraryDays.flatMap((day) => day.places ?? []))]
    : [];

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#14263d]">
      <Header logoSrc={logoSrc} />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-5 sm:px-5 md:px-8 md:pt-7">
        <nav
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#718096]"
          aria-label="Percorso di navigazione"
        >
          <Link to="/" className="hover:text-[#194d79]">Home</Link>
          <span aria-hidden="true">›</span>
          <Link to="/destinazioni/" className="hover:text-[#194d79]">Destinazioni</Link>
          {country && (
            <>
              <span aria-hidden="true">›</span>
              <span>{country}</span>
            </>
          )}
          <span aria-hidden="true">›</span>
          <span className="font-black text-[#20304d]">{destination.name}</span>
        </nav>

        <section className="mt-4 overflow-hidden rounded-[1.45rem] border border-[#e6ded1] bg-[#fffefa]">
          <div className="relative w-full aspect-[16/6] min-h-[220px] max-h-[390px] overflow-hidden">
            <img
              {...imageProps(destination.image)}
              alt={`Veduta di ${destination.name}`}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071729]/18 to-transparent" />
          </div>
        </section>

        <section className="grid gap-7 border-b border-[#e6ded1] py-7 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-10">
          <div>
            <p className="inline-flex rounded-full bg-[#f2ead8] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#173c60]">
              {country}
            </p>

            <h1 className="journal-title mt-4 max-w-4xl text-[2.55rem] font-black leading-[0.98] tracking-[-0.05em] text-[#173c60] sm:text-5xl md:text-6xl">
              {destination.heroTitle}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-[#5b687b] md:text-lg md:leading-8">
              {destination.intro}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {Array.isArray(destination.stats) &&
                destination.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-full border border-[#ded5c5] bg-[#fffefa] px-4 py-2 text-sm text-[#536174]"
                  >
                    <span>{stat.label}: </span>
                    <span className="font-black text-[#173c60]">{stat.value}</span>
                  </div>
                ))}
            </div>
          </div>

          <aside className="rounded-[1.45rem] bg-[#f2ead8] p-6">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#173c60]">
              In breve
            </p>

            <div className="mt-5 space-y-4">
              {Array.isArray(destination.stats) &&
                destination.stats.map((stat) => (
                  <div key={`summary-${stat.label}`} className="flex items-center justify-between gap-6 border-b border-[#d7c8ac] pb-3 last:border-b-0 last:pb-0">
                    <span className="text-sm text-[#526276]">{stat.label}</span>
                    <span className="text-sm font-black text-[#173c60]">{stat.value}</span>
                  </div>
                ))}
            </div>

            {destination.practicalInfo?.prices?.length > 0 && (
              <div className="mt-6 border-t border-[#d7c8ac] pt-5">
                <p className="text-xs font-black uppercase tracking-[0.12em] text-[#173c60]">
                  Costi utili
                </p>
                <p className="mt-2 text-sm leading-6 text-[#526276]">
                  {destination.guide ? "Costi del viaggio 2025, esclusi gli extra non quantificati." : "Trasporti e prezzi indicativi sono raccolti più sotto nella guida."}
                </p>
              </div>
            )}
            {destination.guide && <a href="#guida" className="mt-5 inline-flex w-full justify-center rounded-full bg-[#194d79] px-5 py-3 text-sm font-black text-white">Guida PDF gratuita ↓</a>}
          </aside>
        </section>

        <section className="sticky top-[var(--site-header-height)] z-40 -mx-1 mt-4 overflow-x-auto rounded-[1.15rem] border border-[#e6ded1] bg-[#fffefa]/96 p-1.5 shadow-[0_12px_30px_rgba(20,50,90,0.07)] backdrop-blur-xl">
          <div className="flex min-w-max items-center">
            {hasItinerary && <AnchorTab href="#itinerario" icon="map" label="Itinerario" />}
            {allPlaces.length > 0 && <AnchorTab href="#cosa-vedere" icon="camera" label="Cosa vedere" />}
            {hasFoodGuide && <AnchorTab href="#mangiare" icon="food" label="Dove mangiare" />}
            {hasPracticalInfo && <AnchorTab href="#muoversi" icon="bus" label="Come muoversi" />}
            {hasPracticalInfo && <AnchorTab href="#costi" icon="coins" label="Costi" />}
            {hasPracticalInfo && <AnchorTab href="#consigli" icon="tip" label="Consigli" />}
            {destination.guide && <AnchorTab href="#guida" icon="pdf" label="Guida PDF" />}
          </div>
        </section>

        {hasItinerary && (
          <section id="itinerario" className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] pt-10">
            <div className="mb-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#194d79]">
                Itinerario
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-[#173c60] md:text-4xl">
                Giorno per giorno
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {destination.itineraryDays.map((day, index) => {
                const titleParts = day.label.split("—");
                const dayTitle = titleParts.length > 1 ? titleParts.slice(1).join("—").trim() : day.label;

                return (
                  <a
                    key={day.label}
                    href={`#giorno-${index + 1}`}
                    className="group overflow-hidden rounded-[1.35rem] border border-[#e6ded1] bg-[#fffefa] shadow-[0_8px_24px_rgba(20,50,90,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(20,50,90,0.08)]"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#dbe7f2]">
                      <img
                        {...imageProps(day.image ?? destination.image, "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw")}
                        alt={`${destination.name}, giorno ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#fffefa] px-3 py-1 text-xs font-black text-[#194d79] shadow-sm">
                        Giorno {index + 1}
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-black leading-tight tracking-[-0.02em] text-[#173c60]">
                        {dayTitle}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#68778a]">
                        {(day.places ?? []).slice(0, 3).join(", ")}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        <section className="grid gap-5 pt-7 lg:grid-cols-2">
          {allPlaces.length > 0 && (
            <InfoCard id="cosa-vedere" icon="camera" title={destination.sightsTitle ?? `Cosa vedere a ${destination.name}`}>
              <div className="grid gap-2 sm:grid-cols-2">
                {(destination.highlights ?? allPlaces.slice(0, 10)).map((place) => (
                  <div key={place} className="rounded-xl bg-[#f7f2e7] px-4 py-3 text-sm font-semibold text-[#314056]">
                    {place}
                  </div>
                ))}
              </div>
            </InfoCard>
          )}

          {hasFoodGuide && (
            <InfoCard id="mangiare" icon="food" title="Dove mangiare">
              {destination.foodGuide.groups ? (
                <div className="grid gap-5 sm:grid-cols-2">
                  {destination.foodGuide.groups.map((group) => (
                    <div key={group.label}><p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">{group.label}</p><div className="mt-3"><BulletList items={group.items} /></div></div>
                  ))}
                </div>
              ) : (
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">Colazione</p>
                  <div className="mt-3"><BulletList items={destination.foodGuide.breakfast} /></div>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">Street food</p>
                  <div className="mt-3"><BulletList items={destination.foodGuide.streetFood} /></div>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">Ristoranti</p>
                  <div className="mt-3"><BulletList items={destination.foodGuide.restaurants} /></div>
                </div>
              </div>
              )}
            {destination.foodGuide.articleLink && (
                <Link
                  to={destination.foodGuide.articleLink.to}
                  className="mt-5 block font-bold text-[#194d79] underline underline-offset-4"
                >
                  {destination.foodGuide.articleLink.label} →
                </Link>
              )}
            </InfoCard>
          )}

          {hasPracticalInfo && (
            <InfoCard id="muoversi" icon="bus" title="Come muoversi">
              <BulletList items={destination.practicalInfo.gettingAround} />
              {destination.practicalInfo.airportToCenter?.length > 0 && <div className="mt-5 rounded-xl bg-[#f7f2e7] p-4">
                <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">
                  Dall&apos;aeroporto
                </p>
                <div className="mt-3"><BulletList items={destination.practicalInfo.airportToCenter} /></div>
                {destination.practicalInfo.airportArticleLink && (
                  <Link to={destination.practicalInfo.airportArticleLink.to} className="mt-4 block font-bold text-[#194d79] underline underline-offset-4">
                    {destination.practicalInfo.airportArticleLink.label} →
                  </Link>
                )}
              </div>}
            </InfoCard>
          )}

          {hasPracticalInfo && (
            <InfoCard id="consigli" icon="tip" title="Consigli pratici">
              <BulletList items={destination.practicalInfo.notes} />
              {destination.practicalInfo.whenToGo?.length > 0 && <div className="mt-5">
                <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">
                  Quando andare
                </p>
                <div className="mt-3"><BulletList items={destination.practicalInfo.whenToGo} /></div>
              </div>}
            </InfoCard>
          )}
        </section>

        {hasPracticalInfo && (
          <section id="costi" className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] pt-8">
            <div className="rounded-[1.5rem] border border-[#e6ded1] bg-[#fffefa] p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1e9d8] text-[#194d79]">
                  <Icon name="coins" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">
                    Budget
                  </p>
                  <h2 className="text-2xl font-black tracking-[-0.03em] text-[#173c60]">
                    {destination.guide ? "Quanto abbiamo speso" : "Costi utili già verificati"}
                  </h2>
                </div>
              </div>

              <div className="mt-5">
                <BulletList items={destination.practicalInfo.prices} />
              </div>

              <p className="mt-5 rounded-xl bg-[#fff7e8] px-4 py-3 text-sm leading-6 text-[#725b29]">
                {destination.practicalInfo.budgetNote ?? "Il totale reale del viaggio verrà aggiunto solo quando avremo tutte le spese effettivamente sostenute."}
              </p>
            </div>
          </section>
        )}

        {hasItinerary && (
          <section className="pt-12">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#194d79]">
              Itinerario completo
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-[#173c60] md:text-4xl">
              Tutte le tappe, senza saltare nulla
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {destination.itineraryDays.map((day, index) => {
                const titleParts = day.label.split("—");
                const dayTitle = titleParts.length > 1 ? titleParts.slice(1).join("—").trim() : day.label;

                return (
                  <article
                    key={`detail-${day.label}`}
                    id={`giorno-${index + 1}`}
                    className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] rounded-[1.5rem] border border-[#e6ded1] bg-[#fffefa] p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#194d79] text-sm font-black text-white">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.12em] text-[#194d79]">
                          Giorno {index + 1}
                        </p>
                        <h3 className="mt-1 text-2xl font-black tracking-[-0.03em] text-[#173c60]">
                          {dayTitle}
                        </h3>
                      </div>
                    </div>

                    {day.description && <p className="mt-5 text-sm leading-6 text-[#58667a]">{day.description}</p>}
                    <div className="mt-5 divide-y divide-[#e7edf4]">
                      {(day.places ?? []).map((place) => (
                        <div key={place} className="flex items-center gap-3 py-3.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2ead8] text-xs font-black text-[#194d79]">✓</span>
                          {day.placeLinks?.[place] ? <a href={day.placeLinks[place]} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#415066] underline decoration-[#adc9e8] underline-offset-2 hover:text-[#194d79]">{place}</a> : <span className="font-semibold text-[#415066]">{place}</span>}
                        </div>
                      ))}
                    </div>
                    {(day.stay || day.food) && <div className="mt-5 space-y-3 rounded-xl bg-[#f7f2e7] p-4 text-sm leading-6 text-[#58667a]">
                      {day.stay && <p><strong className="block text-[#173c60]">Dove dormire</strong>{day.stay}</p>}
                      {day.food && <p><strong className="block text-[#173c60]">Dove mangiare</strong>{day.food}</p>}
                    </div>}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {hasGallery && (
          <section id="galleria" className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] pt-12">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#194d79]">Fotografie</p>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-[#173c60] md:text-4xl">
              {destination.name} in immagini
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destination.gallery.map((image, index) => (
                <figure key={`${image}-${index}`} className="aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-[#e6ded1]">
                  <img
                    {...imageProps(image, "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw")}
                    alt={`${destination.name}, fotografia ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {destination.guide && (
          <section id="guida" className="scroll-mt-[calc(var(--site-header-height)+4.5rem)] pt-12">
            <div className="grid gap-5 rounded-[1.6rem] bg-[#173c60] p-7 text-white md:grid-cols-[1fr_auto] md:items-center md:p-9">
              <div><p className="text-xs font-black uppercase tracking-[0.16em] text-[#a9d0ff]">Guida gratuita</p><h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">{destination.guide.title}</h2><p className="mt-4 leading-7 text-white/75">{destination.guide.pages} pagine. {destination.guide.description}</p></div>
              <a href={destination.guide.path} download className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#fffefa] px-6 py-3 text-sm font-black text-[#173c60]">Scarica la guida PDF ↓</a>
            </div>
          </section>
        )}
        {destination.consultation && (
          <section className="pt-6">
            <div className="grid gap-5 rounded-[1.5rem] border border-[#e6ded1] bg-[#fffefa] p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
              <div><h2 className="text-2xl font-black tracking-[-0.03em] text-[#173c60]">{destination.consultation.title}</h2><p className="mt-3 leading-7 text-[#58667a]">{destination.consultation.description}</p></div>
              <a href={destination.consultation.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#194d79] px-6 py-3 text-sm font-black text-white">Scrivici su Instagram</a>
            </div>
          </section>
        )}

        {destination.slug === "bucarest" && (
          <section className="pt-12">
            <div className="grid overflow-hidden rounded-[1.6rem] bg-[#173c60] text-white md:grid-cols-[1fr_auto] md:items-center">
              <div className="p-7 md:p-9">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#a9d0ff]">
                  Esperienza personale
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">
                  Vuoi vedere com&apos;è andata davvero?
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-white/75">
                  Nel nostro racconto trovi il viaggio reale a Bucarest, le scelte fatte sul posto e le esperienze che ci hanno sorpreso di più.
                </p>
              </div>

              <div className="p-7 pt-0 md:p-9 md:pl-0">
                <Link
                  to="/articoli/bucarest-ci-ha-sorpresi/"
                  className="inline-flex min-h-12 items-center rounded-full bg-[#fffefa] px-6 py-3 text-sm font-black text-[#173c60] transition hover:-translate-y-0.5"
                >
                  Leggi il racconto →
                </Link>
              </div>
            </div>
          </section>
        )}
        <div className="mt-12"><InstagramFollow /></div>
      </main>

      <Footer />
    </div>
  );
}
