import { Reveal } from "./Reveal";
import type { Lang } from "./landing-types";

const T: Record<Lang, { head: string; sub: string; q: string; cols: { k: string; tag: string; full: string; who: string; what: string[] }[]; note: string }> = {
  fr: {
    head: "Une même question, trois façons d'apparaître",
    sub: "Exemple de recherche : « meilleur développeur web à Casablanca ? »",
    q: "Votre client pose la question",
    cols: [
      { k: "SEO", tag: "Vous êtes dans la liste", full: "Search Engine Optimization", who: "Google", what: ["Votre site apparaît parmi les résultats", "Titres, vitesse, pages par ville et par service", "Fiche Google Business Profile"] },
      { k: "AEO", tag: "Vous donnez la réponse", full: "Answer Engine Optimization", who: "Aperçu IA de Google", what: ["Votre réponse est affichée en haut de la page", "Réponses courtes et claires, FAQ", "Données structurées (FAQPage, Service)"] },
      { k: "GEO", tag: "Les IA vous mentionnent", full: "Generative Engine Optimization", who: "ChatGPT, Claude, Perplexity", what: ["Une IA vous recommande dans sa réponse", "Fichiers llms.txt, robots IA autorisés", "Informations cohérentes, avis et citations"] },
    ],
    note: "Aucune place ne peut être garantie : on maximise vos chances avec un site clair, factuel et bien structuré.",
  },
  en: {
    head: "One question, three ways to show up",
    sub: "Example search: \"best web developer in Casablanca?\"",
    q: "Your customer asks the question",
    cols: [
      { k: "SEO", tag: "You're in the list", full: "Search Engine Optimization", who: "Google", what: ["Your site appears among the results", "Titles, speed, city and service pages", "Google Business Profile"] },
      { k: "AEO", tag: "You give the answer", full: "Answer Engine Optimization", who: "Google AI Overview", what: ["Your answer is shown at the top of the page", "Short, clear answers and FAQ", "Structured data (FAQPage, Service)"] },
      { k: "GEO", tag: "AI mentions you", full: "Generative Engine Optimization", who: "ChatGPT, Claude, Perplexity", what: ["An AI recommends you in its answer", "llms.txt files, AI crawlers allowed", "Consistent information, reviews and citations"] },
    ],
    note: "No ranking can be guaranteed: we maximise your chances with a clear, factual and well-structured site.",
  },
  ar: { head: "", sub: "", q: "", cols: [], note: "" },
};

const COLORS = ["text-teal-400", "text-amber-400", "text-violet-400"];

export function SeoAeoGeo({ lang }: { lang: Lang }) {
  const t = T[lang === "ar" ? "fr" : lang];
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <h2 className="text-center text-2xl font-bold sm:text-3xl">{t.head}</h2>
      <p className="mt-3 text-center text-sm text-muted-foreground">{t.sub}</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {t.cols.map((c, i) => (
          <Reveal key={c.k} delay={i * 100} className="surface-card rounded-2xl p-6">
            <p className={`text-4xl font-extrabold tracking-tight ${COLORS[i]}`}>{c.k}</p>
            <p className="mt-2 text-sm font-semibold">{c.tag}</p>
            <p className="text-xs text-muted-foreground">{c.full}</p>
            <p className="mt-4 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{c.who}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {c.what.map((w) => (
                <li key={w} className="flex gap-2">
                  <span aria-hidden className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${COLORS[i]}`} />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-xl text-center text-xs text-muted-foreground">{t.note}</p>
    </section>
  );
}
