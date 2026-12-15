import { mk, type LandingPage } from "./landing-types";

// ---------- Secteurs ----------
type Sec = { slug: string; name: string; title: string; intro: string; specifics: string[]; faq: { q: string; a: string }; kw: string[]; accent?: "teal" | "amber" | "violet" };
const sector = (s: Sec): LandingPage =>
  mk({
    group: "secteur", slug: s.slug, eyebrow: `Site web · ${s.name}`, title: s.title, intro: s.intro, accent: s.accent ?? "teal",
    features: [...s.specifics, "Design responsive, adapté mobile", "Référencement local de base sur Google", "Livré en 7 à 10 jours, domaine et hébergement la première année"],
    faqs: [
      s.faq,
      { q: `Combien coûte un site web pour ${s.name} ?`, a: "Un site vitrine démarre à 2 450 DH, avec 5 à 8 pages, un design adapté au mobile, un référencement local de base, et le domaine et l'hébergement la première année. Devis gratuit sous 24h." },
    ],
    t: `${s.title} | Najah Web`,
    d: `${s.title} : ${s.specifics[0].toLowerCase()}, site rapide et optimisé pour Google. Développeur web à Casablanca, devis gratuit sous 24h.`,
    k: s.kw,
  });

export const frSectors: LandingPage[] = [
  sector({ slug: "site-web-hotel-riad-maroc", name: "un hôtel ou un riad", title: "Création de site web pour hôtel et riad au Maroc",
    intro: "Votre site est votre meilleure vitrine face aux plateformes de réservation. Je crée des sites élégants pour hôtels, riads et maisons d'hôtes, avec photos, chambres, tarifs et contact direct avec les voyageurs.",
    specifics: ["Galerie photo plein écran des chambres et des espaces", "Présentation des chambres, services et tarifs", "Demande de réservation directe par formulaire ou WhatsApp", "Site multilingue (français, anglais, arabe) pour les voyageurs"],
    faq: { q: "Un site propre à mon riad est-il utile en plus des plateformes de réservation ?", a: "Oui : il vous permet de recevoir des réservations directes sans commission, de présenter votre établissement à votre image et d'être trouvé sur Google." },
    kw: ["site web hôtel Maroc", "site web riad Maroc", "création site riad Marrakech", "site maison d'hôtes Maroc", "réservation directe hôtel"] }),
  sector({ slug: "site-web-restaurant-casablanca", name: "un restaurant", title: "Création de site web pour restaurant à Casablanca",
    intro: "Menu, photos, horaires, adresse et réservation : un site de restaurant clair donne envie de venir et de réserver. Je le conçois pour qu'il apparaisse dans les recherches locales autour de chez vous.",
    specifics: ["Menu et carte consultables facilement sur mobile", "Galerie photo des plats et de l'ambiance", "Horaires, adresse, plan Google Maps et bouton d'appel", "Réservation de table par formulaire ou WhatsApp"],
    faq: { q: "Mon restaurant sera-t-il visible dans Google Maps ?", a: "Le site renforce votre visibilité locale. Pour Google Maps, la fiche Google Business Profile est essentielle : je vous aide à la compléter et à la relier au site." },
    kw: ["site web restaurant Casablanca", "site restaurant Maroc", "création site restaurant", "menu en ligne restaurant", "réservation en ligne restaurant Maroc"], accent: "amber" }),
  sector({ slug: "site-web-pressing-casablanca", name: "un pressing", title: "Création de site web pour pressing à Casablanca",
    intro: "Présentez vos services de nettoyage, vos tarifs, vos délais et votre zone de collecte. Un site de pressing simple et rassurant pour être trouvé par les habitants de votre quartier.",
    specifics: ["Liste des services et des tarifs", "Zone de collecte et de livraison à domicile", "Photos de l'atelier et avant/après", "Bouton d'appel et WhatsApp pour une demande immédiate"],
    faq: { q: "Puis-je recevoir des demandes de collecte depuis le site ?", a: "Oui, via un formulaire simple ou un message WhatsApp pré-rempli, ce qui évite les appels manqués." },
    kw: ["site web pressing Casablanca", "site pressing Maroc", "création site pressing", "pressing en ligne"] }),
  sector({ slug: "site-web-clinique-cabinet-medical-maroc", name: "une clinique ou un cabinet médical", title: "Création de site web pour clinique et cabinet médical au Maroc",
    intro: "Un site professionnel rassure les patients : présentation du praticien, spécialités, horaires, accès et prise de rendez-vous, dans le respect de la déontologie de votre profession.",
    specifics: ["Présentation du cabinet, de l'équipe et des spécialités", "Informations pratiques, horaires et plan d'accès", "Demande de rendez-vous en ligne", "Pages d'information claires pour les patients"],
    faq: { q: "Le site respecte-t-il les règles de communication de ma profession ?", a: "Je conçois un site sobre et informatif. Le contenu reste sous votre responsabilité et doit respecter les règles de votre ordre professionnel." },
    kw: ["site web cabinet médical Maroc", "site web clinique Maroc", "site web médecin Casablanca", "prise de rendez-vous en ligne médecin Maroc", "création site médecin"], accent: "amber" }),
  sector({ slug: "site-web-avocat-maroc", name: "un cabinet d'avocat", title: "Création de site web pour avocat et cabinet d'avocats au Maroc",
    intro: "Un site sobre et crédible pour présenter votre cabinet, vos domaines d'intervention et vos coordonnées. Il aide vos futurs clients à vous trouver et à vous contacter en confiance.",
    specifics: ["Présentation du cabinet et des domaines de droit", "Pages dédiées par domaine d'intervention (bon pour le SEO)", "Formulaire de contact confidentiel", "Articles d'information juridique grand public"],
    faq: { q: "Quel contenu publier sur le site d'un cabinet d'avocat ?", a: "Une présentation claire, vos domaines d'intervention et des articles pédagogiques, en respectant les règles de communication de votre profession." },
    kw: ["site web avocat Maroc", "site cabinet d'avocats Casablanca", "création site avocat", "site web juriste Maroc"] }),
  sector({ slug: "site-web-architecte-maroc", name: "un architecte", title: "Création de site web pour architecte au Maroc",
    intro: "Votre travail est visuel : votre site doit le montrer. Portfolio de projets, plans, photos et présentation de votre démarche, dans un design épuré qui met vos réalisations en valeur.",
    specifics: ["Portfolio de projets avec grandes images", "Fiches projets (lieu, surface, programme)", "Présentation de votre démarche et de l'équipe", "Chargement rapide malgré les images lourdes"],
    faq: { q: "Les images lourdes ralentiront-elles mon site ?", a: "Non. Les images sont optimisées (format WebP, chargement différé) pour conserver une qualité visuelle élevée avec un site rapide." },
    kw: ["site web architecte Maroc", "portfolio architecte en ligne", "site web architecte d'intérieur Casablanca", "création site architecte"], accent: "violet" }),
  sector({ slug: "site-web-dentiste-maroc", name: "un dentiste", title: "Création de site web pour dentiste au Maroc",
    intro: "Présentez votre cabinet dentaire, vos soins et votre équipe, et permettez à vos patients de demander un rendez-vous en quelques secondes depuis leur téléphone.",
    specifics: ["Présentation des soins : implants, orthodontie, blanchiment…", "Équipe, équipements et photos du cabinet", "Demande de rendez-vous en ligne", "Horaires, adresse et bouton d'appel"],
    faq: { q: "Le site peut-il m'aider à trouver de nouveaux patients ?", a: "Oui, en apparaissant dans les recherches locales du type « dentiste à Casablanca », avec une fiche Google Business Profile complétée et un site rapide." },
    kw: ["site web dentiste Maroc", "site cabinet dentaire Casablanca", "création site dentiste", "site web orthodontiste"] }),
  sector({ slug: "site-web-immobilier-maroc", name: "une agence immobilière", title: "Création de site web immobilier au Maroc",
    intro: "Présentez vos biens à vendre et à louer avec des fiches détaillées, des photos, des filtres par ville et type de bien, et un contact direct avec vos équipes pour transformer les visites en demandes.",
    specifics: ["Fiches de biens avec galerie photo et caractéristiques", "Filtres par ville, type et budget", "Formulaire de demande de visite et contact WhatsApp", "Espace d'administration pour ajouter vos annonces"],
    faq: { q: "Puis-je ajouter moi-même mes annonces ?", a: "Oui, un espace d'administration simple vous permet d'ajouter, modifier et retirer vos biens sans développeur." },
    kw: ["site web immobilier Maroc", "création site agence immobilière", "site annonces immobilières Maroc", "site immobilier Casablanca"], accent: "amber" }),
  sector({ slug: "site-reservation-en-ligne-maroc", name: "un service avec réservation", title: "Création de site de réservation en ligne au Maroc",
    intro: "Coiffeur, salle de sport, coach, location, guide touristique : laissez vos clients réserver un créneau en ligne, 24h/24, avec confirmation automatique et gestion de votre planning.",
    specifics: ["Calendrier de disponibilités et choix du créneau", "Confirmation automatique par e-mail ou WhatsApp", "Espace administrateur pour gérer les réservations", "Paiement en ligne ou sur place selon votre activité"],
    faq: { q: "Quelle différence avec un simple formulaire de contact ?", a: "Le client choisit lui-même un créneau libre, ce qui évite les échanges répétés et les doubles réservations. Votre planning se met à jour automatiquement." },
    kw: ["site réservation en ligne Maroc", "application de réservation Maroc", "système de réservation en ligne", "prise de rendez-vous en ligne", "développement application réservation"], accent: "violet" }),
];

// ---------- Villes ----------
type City = { slug: string; name: string; ctx: string };
const city = (c: City): LandingPage =>
  mk({
    group: "ville", slug: `creation-site-web-${c.slug}`, eyebrow: `Création de site web · ${c.name}`,
    title: `Création de site web à ${c.name}`,
    intro: `Développeur web basé à Casablanca, je crée des sites vitrines, des boutiques en ligne et des applications sur mesure pour les entreprises et indépendants de ${c.name}. ${c.ctx} Le projet se mène entièrement à distance : téléphone, WhatsApp et visioconférence.`,
    features: [`Site vitrine pour votre activité à ${c.name}, à partir de 2 450 DH`, `Référencement local pour apparaître dans les recherches « ${c.name} »`, "Boutique en ligne avec paiement et livraison à partir de 5 600 DH", "Application web sur mesure sur devis", "Aucun déplacement nécessaire, projet suivi à distance", "Livraison d'un site vitrine en 7 à 10 jours"],
    faqs: [
      { q: `Travaillez-vous avec des entreprises de ${c.name} ?`, a: `Oui. Je suis basé à Casablanca et je travaille à distance avec des clients de ${c.name} : cadrage du besoin, validation de la maquette et livraison se font par téléphone, WhatsApp et visioconférence.` },
      { q: `Combien coûte la création d'un site web à ${c.name} ?`, a: "Un site vitrine démarre à 2 450 DH, une boutique en ligne à 5 600 DH et une application sur mesure est chiffrée sur devis. Devis gratuit sous 24h." },
    ],
    t: `Création de site web à ${c.name} dès 2 450 DH | Najah Web`,
    d: `Création de site web à ${c.name} : site vitrine, boutique en ligne et application sur mesure. Développeur web freelance, devis gratuit sous 24h.`,
    k: [`création site web ${c.name}`, `développeur web ${c.name}`, `agence web ${c.name}`, `site vitrine ${c.name}`, `création site internet ${c.name}`, `boutique en ligne ${c.name}`],
    accent: "amber",
  });

export const frCities: LandingPage[] = [
  { slug: "tanger", name: "Tanger", ctx: "Ville portuaire et industrielle du nord du Maroc, Tanger compte de nombreuses entreprises, commerces et acteurs du tourisme qui ont besoin d'une présence en ligne solide." },
  { slug: "fes", name: "Fès", ctx: "Entre artisanat, tourisme et services, les professionnels de Fès gagnent à être visibles sur Google auprès de clients locaux comme de visiteurs étrangers." },
  { slug: "agadir", name: "Agadir", ctx: "Ville touristique et balnéaire de la région du Souss, Agadir réunit hôtels, restaurants, commerces et services qui profitent d'un site clair et multilingue." },
  { slug: "mohammedia", name: "Mohammedia", ctx: "Ville voisine de Casablanca, tournée vers l'industrie et les services, Mohammedia offre un terrain idéal pour le référencement local." },
  { slug: "berrechid", name: "Berrechid", ctx: "Ville industrielle et commerciale proche de Casablanca, Berrechid regroupe des entreprises qui veulent gagner en visibilité auprès de leurs clients et partenaires." },
  { slug: "settat", name: "Settat", ctx: "Ville universitaire et économique de la région Casablanca-Settat, Settat compte des professionnels, commerces et établissements qui gagnent à être trouvés en ligne." },
  { slug: "el-jadida", name: "El Jadida", ctx: "Entre tourisme balnéaire, commerce et activité industrielle, les entreprises d'El Jadida peuvent toucher une clientèle locale et de passage grâce à un site bien référencé." },
  { slug: "kenitra", name: "Kénitra", ctx: "Ville dynamique de la région Rabat-Salé-Kénitra, au cœur d'un tissu industriel et commercial en croissance, Kénitra offre de belles opportunités au référencement local." },
  { slug: "meknes", name: "Meknès", ctx: "Ville impériale, Meknès réunit agriculture, artisanat, tourisme et services : autant d'activités qui profitent d'un site professionnel et multilingue." },
].map(city);
