import { asset } from "../utils/assets";
import { imageProps } from "../utils/images";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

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
      <main className="bg-[#f4f8fc] text-[#13233f]">
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 md:grid-cols-[1.05fr_1fr] md:gap-10 md:px-8 md:py-12">
            <div className="min-w-0">
              <h1 className="max-w-xl text-4xl font-black leading-[1.05] tracking-[-0.045em] text-[#0d1f45] sm:text-5xl lg:text-6xl">
                Viaggi veri in Europa
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-[#58687a] md:text-lg">
                I viaggi che raccontiamo su Instagram, con itinerari e costi reali.
              </p>

              <div className="relative mt-6 w-full max-w-xl text-left">
                <form
                  onSubmit={handleSearch}
                  className="flex items-center overflow-hidden rounded-full border border-[#dce6f1] bg-[#f7faff] shadow-sm"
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
                    className="m-1.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b67d8] text-white transition hover:bg-[#0857b7]"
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
            <figure className="relative h-52 overflow-hidden rounded-[1.45rem] bg-[#dce6f1] sm:h-64 md:h-[340px]">
              <img
                {...imageProps(asset("irlanda-2025/giorno-6.png"))}
                alt="La costa del Kerry, Irlanda"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-9 md:px-8 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black tracking-[-0.035em] text-[#0d1f45] md:text-3xl">
              Guide di viaggio
            </h2>
            <Link
              to="/destinazioni/"
              className="shrink-0 text-sm font-bold text-[#0b67d8] hover:text-[#0857b7]"
            >
              Tutte le guide →
            </Link>
          </div>

          {destinations.length > 0 ? (
            <div className={`mt-5 grid gap-4 sm:grid-cols-2 ${destinations.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {destinations.slice(0, 6).map((destination) => (
                <Link
                  key={destination.slug}
                  to={`/destinazioni/${destination.slug}/`}
                  className="group relative min-h-[220px] md:min-h-[260px] overflow-hidden rounded-[1.35rem] bg-[#dce6f1]"
                >
                  <img
                    {...imageProps(destination.image, destinations.length > 2 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, 50vw")}
                    alt={`Veduta di ${destination.name}`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06162a]/90 via-[#06162a]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-2xl font-black tracking-[-0.03em] text-white">
                      {destination.name}
                    </h3>
                    {(destination.country ?? destination.tag) !== destination.name && (
                      <p className="mt-1 text-sm font-medium text-white/85">
                        {destination.country ?? destination.tag}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-[#dce6f1] bg-white p-8 text-center">
              <p className="font-bold text-[#607086]">Nuove destinazioni in preparazione.</p>
            </div>
          )}
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-12 md:px-8 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black tracking-[-0.035em] text-[#0d1f45] md:text-3xl">
              Racconti di viaggio
            </h2>
            <Link
              to="/articoli/"
              className="shrink-0 text-sm font-bold text-[#0b67d8] hover:text-[#0857b7]"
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
                  className={`group overflow-hidden rounded-[1.35rem] border border-[#dce6f1] bg-white transition hover:-translate-y-0.5 ${posts.length === 1 ? "sm:grid sm:grid-cols-[240px_1fr] sm:items-center" : ""}`}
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
