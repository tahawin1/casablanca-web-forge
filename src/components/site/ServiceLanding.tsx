import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, ArrowRight, Check } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { accentStyles } from "./accent";
import { PHONE, PHONE_TEL, PHONE_WA, type ServiceLandingInfo } from "./data";
import { landingPages } from "./landing-pages";
import { ProofBlock } from "./ProofBlock";
import { SeoAeoGeo } from "./SeoAeoGeo";
import type { LandingPage, Lang } from "./landing-types";

const L: Record<Lang, Record<string, string>> = {
  fr: { quick: "Réponse rapide", included: "Ce qui est inclus", get: "Ce que vous obtenez", deliv: "Livré en", call: "Appelez-moi :", faq: "Questions fréquentes", talk: "Parlons de votre projet", free: "Devis gratuit sous 24h, sans engagement.", quote: "Demander un devis", examples: "Voir des exemples", see: "Voir aussi", wa: "Bonjour, je souhaite un devis pour :" },
  en: { quick: "Quick answer", included: "What is included", get: "What you get", deliv: "Delivered in", call: "Call me:", faq: "Frequently asked questions", talk: "Let's talk about your project", free: "Free quote within 24 hours, no commitment.", quote: "Request a quote", examples: "See examples", see: "See also", wa: "Hello, I would like a quote for:" },
  ar: { quick: "إجابة سريعة", included: "ما الذي يتضمنه", get: "ما ستحصل عليه", deliv: "مدة التسليم:", call: "اتصل بي:", faq: "الأسئلة الشائعة", talk: "لنتحدث عن مشروعك", free: "عرض سعر مجاني خلال 24 ساعة وبدون التزام.", quote: "اطلب عرض سعر", examples: "شاهد أمثلة", see: "اطّلع أيضًا على", wa: "مرحبا، أرغب في عرض سعر لـ:" },
};

export function ServiceLanding({ service }: { service: ServiceLandingInfo & Partial<LandingPage> }) {
  const a = accentStyles[service.accent];
  const lang: Lang = service.lang ?? "fr";
  const t = L[lang];
  const related = landingPages.filter((p) => p.lang === lang && p.slug !== service.slug && (!service.group || p.group === service.group)).slice(0, 6);

  return (
    <div className="relative min-h-screen text-foreground">
      <Header />
      <main lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
        <PageHero eyebrow={service.eyebrow} title={service.title} description={service.intro}>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className={`text-sm font-semibold ${a.text}`}>{service.price}</span>
            <span className="text-sm text-muted-foreground">{t.deliv} {service.delay}</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-5 w-5" />
                {t.call} {PHONE}
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(`${t.wa} ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-base font-medium transition-colors hover:bg-secondary"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </a>
            </Magnetic>
          </div>
        </PageHero>

        {service.faqs[0] && (
          <section data-speakable className="mx-auto max-w-4xl px-5 pt-12">
            <div className="rounded-2xl border border-border bg-card/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.quick}</p>
              <p className="mt-3 text-base font-semibold">{service.faqs[0].q}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.faqs[0].a}</p>
            </div>
          </section>
        )}
        {service.extra === "seo-aeo-geo" && <SeoAeoGeo lang={lang} />}

        <section className="mx-auto max-w-4xl px-5 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            {t.included}
          </p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t.get}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.features.map((f, i) => (
              <Reveal key={f} delay={i * 80} className="surface-card flex items-start gap-3 rounded-xl p-4">
                <Check className={`mt-0.5 h-5 w-5 shrink-0 ${a.text}`} />
                <span className="text-sm text-muted-foreground">{f}</span>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <h2 className="text-2xl font-bold sm:text-3xl">{t.faq}</h2>
            <div className="mt-8 space-y-8">
              {service.faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 80}>
                  <h3 className="text-base font-semibold">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {lang === "fr" && <ProofBlock slug={service.slug} />}

        {related.length > 0 && (
          <nav aria-label={t.see} className="mx-auto max-w-4xl px-5 pb-4">
            <h2 className="text-lg font-semibold">{t.see}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.path}>
                  <a href={r.path} className="inline-block rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                    {r.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">{t.talk}</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
            {t.free}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
              >
                {t.quote} <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Link
              to="/realisations"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-base font-medium transition-colors hover:bg-secondary"
            >
              {t.examples}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
