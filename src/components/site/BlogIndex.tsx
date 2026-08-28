import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "./blog-data";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";

export function BlogIndex() {
  return (
    <div className="relative min-h-screen text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Blog"
          title="Conseils pour créer et faire vivre votre site web"
          description="Des guides concrets sur la création de site, le référencement et le choix d'un prestataire au Maroc — écrits à partir de vrais projets, sans blabla."
        />
        <section className="mx-auto max-w-5xl px-5 py-16">
          <div className="grid gap-6 sm:grid-cols-2">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="surface-card group flex h-full flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {post.category}
                  </span>
                  <h2 className="mt-4 text-lg font-bold leading-snug">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      Lire <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
