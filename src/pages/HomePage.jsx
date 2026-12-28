import { asset } from "../utils/assets";
import { imageProps } from "../utils/images";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import "./home-journal.css";

export default function HomePage({
  destinations,
  posts = [],
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const searchItems = useMemo(() => {
    const destinationItems = destinations.map((destination) => ({
      type: "Destinazione",
      label: destination.name,
      text: destination.intro ?? destination.text,
      to: `/destinazioni/${destination.slug}/`,
    }));

    const articleItems = posts.map((post) => ({
      type: "Articolo",
      label: post.title,
      text: post.excerpt,
      to: `/articoli/${post.slug}/`,
    }));

    return [...destinationItems, ...articleItems];
  }, [destinations, posts]);

  const normalizedQuery = query.trim().toLowerCase();

  const suggestions = normalizedQuery
    ? searchItems
        .filter((item) =>
          `${item.label} ${item.text ?? ""}`.toLowerCase().includes(normalizedQuery)
        )
        .slice(0, 5)
    : [];

  const handleSearch = (event) => {
    event.preventDefault();

    if (suggestions[0]) {
      navigate(suggestions[0].to);
      return;
    }

    if (normalizedQuery) {
      navigate("/destinazioni/");
    }
  };

  return (
    <>
      <main className="bg-[#fbf9f4] text-[#173c60]">
        <section className="journal-hero">
          <div className="journal-layout mx-auto max-w-7xl px-6 py-10 sm:px-10 md:py-14 lg:py-[76px]">
            <div className="journal-intro">
              <h1 className="journal-title text-[2.5rem] sm:text-5xl lg:text-[3.55rem] xl:text-[4rem]">
                L’Europa,<br />un viaggio alla volta.
              </h1>
              <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#52616a] md:text-lg">
                Itinerari, costi reali e consigli dai nostri viaggi.
              </p>

              <div className="relative mx-auto mt-6 w-full max-w-[500px] text-left">
                <form
                  onSubmit={handleSearch}
                  className="flex items-center overflow-hidden rounded-full border border-[#d9cdb9] bg-[#fffefa] shadow-sm"
                >
                  <label htmlFor="travel-search" className="sr-only">
                    Cerca una destinazione o un itinerario
                  </label>
                  <input
                    id="travel-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Dove vuoi andare?"
                    autoComplete="off"
                    className="min-w-0 flex-1 bg-transparent px-6 py-4 text-base text-[#20304d] outline-none placeholder:text-[#8b98a9]"
                  />
                  <button
                    type="submit"
                    className="m-1.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#194d79] text-white transition hover:bg-[#123653]"
                    aria-label="Cerca"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                  </button>
                </form>

                {suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-2xl border border-[#dbe6f1] bg-white shadow-[0_20px_45px_rgba(12,39,75,0.18)]">
                    {suggestions.map((item) => (
                      <button
                        key={`${item.type}-${item.to}`}
                        type="button"
                        onClick={() => navigate(item.to)}
                        className="flex w-full items-start gap-4 border-b border-[#edf2f7] px-5 py-4 text-left transition last:border-b-0 hover:bg-[#f4f8fc]"
                      >
                        <span className="mt-0.5 rounded-full bg-[#eaf3ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.1em] text-[#0b67d8]">
                          {item.type}
                        </span>
                        <span>
                          <span className="block font-black text-[#14233f]">{item.label}</span>
                          {item.text && (
                            <span className="mt-1 block line-clamp-1 text-sm text-[#718096]">
                              {item.text}
                            </span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <figure className="journal-postcard journal-postcard--left">
              <img {...imageProps(asset("irlanda-2025/giorno-6.png"))}
                alt="Costa del Kerry, Irlanda" fetchPriority="high" />
              <figcaption>Irlanda</figcaption>
            </figure>
            <figure className="journal-postcard journal-postcard--right">
              <img {...imageProps(asset("bucarest-article-ateneul.jpg"), "(max-width: 640px) 40vw, 280px")}
                alt="Ateneo Romeno, Bucarest" decoding="async" />
              <figcaption>Bucarest</figcaption>
            </figure>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-9 md:px-8 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="journal-title text-[1.85rem] md:text-[2.2rem]">
              Guide di viaggio
            </h2>
            <Link
              to="/destinazioni/"
              className="shrink-0 text-sm font-bold text-[#194d79] hover:underline"
            >
              Tutte le guide →
            </Link>
          </div>

          {destinations.length > 0 ? (
            <div className={`mt-5 grid gap-4 sm:grid-cols-2 ${destinations.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {destinations.slice(0, 6).map((destination) => {
                const duration = destination.stats?.find(({ label }) => label === "Durata" || label === "Giorni ideali");
                return (
                  <Link key={destination.slug} to={`/destinazioni/${destination.slug}/`}
                    className="journal-guide group overflow-hidden rounded-xl transition">
                    <div className="relative h-[185px] overflow-hidden bg-[#e7e0d6] md:h-[230px]">
                      <img
                        {...imageProps(destination.image, destinations.length > 2 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, 50vw")}
                        alt={`Veduta di ${destination.name}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4 md:p-5">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-[#173c60] md:text-2xl">{destination.name}</h3>
                        {duration && <p className="mt-1 text-sm text-[#52616a]">
                          {duration.value}{duration.label === "Giorni ideali" ? " giorni" : ""}
                          {destination.guide && " · Guida PDF gratuita"}
                        </p>}
                      </div>
                      <span className="shrink-0 rounded-full border border-[#d7c8ac] px-3 py-1.5 text-lg text-[#194d79]" aria-hidden="true">→</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-[#dce6f1] bg-white p-8 text-center">
              <p className="font-bold text-[#607086]">Nuove destinazioni in preparazione.</p>
            </div>
          )}
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-12 md:px-8 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="journal-title text-[1.85rem] md:text-[2.2rem]">
              Racconti di viaggio
            </h2>
            <Link
              to="/articoli/"
              className="shrink-0 text-sm font-bold text-[#194d79] hover:underline"
            >
              Tutti i racconti →
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className={`mt-5 grid gap-4 ${posts.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""}`}>
              {posts.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  to={`/articoli/${post.slug}/`}
                  className={`group overflow-hidden journal-guide rounded-xl transition ${posts.length === 1 ? "sm:grid sm:grid-cols-[240px_1fr] sm:items-center" : ""}`}
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#dce6f1]">
                    <img
                      {...imageProps(post.image, "(max-width: 768px) 100vw, 50vw")}
                      alt={post.imageAlt ?? post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-black leading-tight tracking-[-0.025em] text-[#13233f]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#6b7889]">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-[#dce6f1] bg-white p-8 text-center">
              <p className="font-bold text-[#607086]">I prossimi articoli sono in preparazione.</p>
            </div>
          )}
        </section>

      </main>

      <Footer />
    </>
  );
}
