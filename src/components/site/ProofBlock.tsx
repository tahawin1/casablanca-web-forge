import { projects, testimonials } from "./data";

// Projet réel (et avis du client) affiché sur les pages où il est pertinent.
const PROOF: Record<string, string> = {
  "creation-site-e-commerce": "Taj Auto Accessoire",
  "creation-site-vitrine": "Hôtel Ryad",
  "site-web-hotel-riad-maroc": "Hôtel Ryad",
  "site-web-restaurant-casablanca": "Hôtel Ryad",
  "site-web-pressing-casablanca": "Pressing Zerktouni",
  "referencement-seo-casablanca": "Pressing Zerktouni",
  casablanca: "Pressing Zerktouni",
};

export function ProofBlock({ slug }: { slug: string }) {
  const project = projects.find((p) => p.name === PROOF[slug]);
  if (!project) return null;
  const review = testimonials.find((t) => t.company === project.name);
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Un projet réalisé</p>
      <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
        {project.name}
        {project.city !== "International" ? ` à ${project.city}` : ""}
      </h2>
      <div className="surface-card mt-8 overflow-hidden rounded-2xl">
        <img src={project.image} alt={`Site web ${project.name} réalisé par Najah Web`} loading="lazy" decoding="async" className="h-56 w-full object-cover object-top sm:h-72" />
        <div className="p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.highlights.map((h) => (
              <li key={h} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{h}</li>
            ))}
          </ul>
          {review && (
            <blockquote className="mt-6 border-t border-border pt-5 text-sm italic leading-relaxed">
              « {review.quote} »
              <footer className="mt-2 text-xs not-italic text-muted-foreground">
                {review.name}, {review.role}, {review.company}
              </footer>
            </blockquote>
          )}
          <p className="mt-6 text-sm font-medium">
            {project.caseStudySlug ? (
              <a href={`/realisations/${project.caseStudySlug}`} className="text-primary underline-offset-4 hover:underline">
                Lire l'étude de cas {project.name}
              </a>
            ) : (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
                Voir le site {project.domain}
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
