import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, CalendarDays } from "lucide-react";
import { blogPosts } from "./blog-data";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";

export function BlogArticle({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="relative min-h-screen text-foreground">
        <Header />
        <main className="mx-auto max-w-3xl px-5 py-32 text-center">
          <h1 className="text-3xl font-bold">Article introuvable</h1>
          <Link to="/blog" className="mt-6 inline-block text-primary hover:opacity-80">
            Voir tous les articles
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug);
  const formattedDate = new Date(post.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative min-h-screen text-foreground">
      <Header />
      <main>
        <PageHero eyebrow={post.category} title={post.title} description={post.description}>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" /> {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>
        </PageHero>

        <article className="mx-auto max-w-3xl px-5 py-16">
          <Reveal>
            <p className="text-base leading-relaxed text-muted-foreground">{post.intro}</p>
          </Reveal>

          {post.sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 60} className="mt-12">
              <h2 className="text-xl font-bold sm:text-2xl">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.body.map((p, pi) => (
                  <p key={pi} className="text-base leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}

          {post.faqs && post.faqs.length > 0 && (
            <Reveal className="mt-12 border-t border-border pt-10">
              <h2 className="text-xl font-bold sm:text-2xl">Questions fréquentes</h2>
              <div className="mt-6 space-y-6">
                {post.faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-semibold">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal className="mt-12 rounded-2xl bg-secondary/60 p-6">
            <h2 className="text-base font-bold">En résumé</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.summary}</p>
          </Reveal>
        </article>

        <section className="border-t border-border bg-card/40">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">Un projet en tête ?</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
              Devis gratuit sous 24h. On en discute par téléphone ou WhatsApp.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
            >
              Demander un devis <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {otherPosts.length > 0 && (
          <section className="mx-auto max-w-5xl px-5 py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              À lire aussi
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="surface-card rounded-2xl p-6 transition-transform hover:-translate-y-1"
                >
                  <h3 className="font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
