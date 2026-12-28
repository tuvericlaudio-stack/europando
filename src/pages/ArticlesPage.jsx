import { imageProps } from "../utils/images";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ArticlesPage({ logoSrc, posts }) {
  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#17202c]">
      <Header logoSrc={logoSrc} />

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-14 md:px-8 md:pb-14 md:pt-18">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#194d79]">
          Articoli
        </p>
        <h1 className="journal-title mt-4 text-4xl md:text-6xl font-black tracking-[-0.05em] text-[#173c60]">
          Guide da leggere con calma.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5f6875]">
          Una raccolta di articoli pensati per essere chiari, ordinati e facili
          da far crescere nel tempo.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-[1.7rem] border border-[#e6ded1] bg-[#fffefa] shadow-[0_10px_22px_rgba(20,40,70,0.05)] hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(20,40,70,0.08)] transition"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  {...imageProps(post.image, "(max-width: 768px) 100vw, 50vw")}
                  alt={post.imageAlt ?? post.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/42 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#fffefa]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a8798]">
                  {post.meta}
                </div>

                <h2 className="mt-3 text-2xl font-black tracking-[-0.02em] leading-tight transition group-hover:text-[#194d79]">
                  <Link to={`/articoli/${post.slug}/`}>{post.title}</Link>
                </h2>

                <p className="mt-4 text-[#5f6875] leading-8">
                  {post.excerpt}
                </p>

                <Link
                  to={`/articoli/${post.slug}/`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[#194d79]"
                >
                  Apri articolo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}