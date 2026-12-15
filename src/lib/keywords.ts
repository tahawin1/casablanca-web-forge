// Mots-clés SEO par thématique (recherche Google en français, Maroc).
// Utilisés dans la balise meta keywords (Bing/Yandex) et comme référence éditoriale.
const uniq = (a: string[]) => Array.from(new Set(a));

export const KW_CREATION = [
  "création site web Maroc", "création site web Casablanca", "création de site internet Maroc",
  "création site internet Casablanca", "création de site web professionnel", "créer un site web au Maroc",
  "faire un site web Casablanca", "réalisation site web Maroc", "développeur web freelance Casablanca",
  "développeur web freelance Maroc", "webmaster freelance Casablanca", "agence web Casablanca",
  "agence digitale Casablanca", "agence de création de site web Maroc", "web designer Casablanca",
  "créateur de site web Maroc", "prix création site web Maroc", "tarif création site internet Maroc",
  "combien coûte un site web au Maroc", "devis site web Maroc", "création site web pas cher Maroc",
  "création site web clé en main", "site web professionnel Maroc", "site web responsive Maroc",
];

export const KW_VITRINE = [
  "création site vitrine Casablanca", "création site vitrine Maroc", "site vitrine professionnel",
  "site vitrine pas cher Maroc", "prix site vitrine Maroc", "site vitrine pour entreprise",
  "site vitrine pour artisan", "site vitrine pour médecin", "site vitrine pour avocat",
  "site vitrine pour restaurant", "site vitrine pour hôtel", "site vitrine pour auto-école",
  "site internet pour indépendant", "site web TPE PME Maroc", "site web pour petite entreprise Maroc",
];

export const KW_ECOMMERCE = [
  "création site e-commerce Maroc", "création boutique en ligne Maroc", "créer une boutique en ligne Casablanca",
  "site e-commerce Casablanca", "boutique en ligne paiement à la livraison", "site e-commerce paiement CMI",
  "boutique en ligne Maroc prix", "créer un site de vente en ligne Maroc", "e-commerce Maroc livraison COD",
  "développement e-commerce sur mesure", "site de vente en ligne pas cher", "dropshipping Maroc site web",
  "boutique Shopify Maroc", "boutique WooCommerce Maroc",
];

export const KW_APPLICATION = [
  "création application web Maroc", "développement application web Casablanca", "développement web sur mesure Maroc",
  "développeur React Casablanca", "développeur full stack Maroc", "développeur Next.js freelance",
  "application web sur mesure", "application de réservation en ligne", "espace client en ligne",
  "tableau de bord web sur mesure", "logiciel de gestion sur mesure Maroc", "développement SaaS Maroc",
  "développement API REST", "application métier sur mesure", "plateforme web sur mesure",
  "développement application mobile PWA", "développement logiciel Casablanca", "CRM sur mesure Maroc",
];

export const KW_SERVICES_WEB = [
  "refonte site web Casablanca", "refonte site internet Maroc", "redesign site web",
  "référencement SEO Casablanca", "agence SEO Maroc", "consultant SEO freelance Maroc",
  "référencement local Google", "optimisation SEO site web", "SEO local Casablanca",
  "optimisation vitesse site web", "maintenance site web Maroc", "hébergement site web Maroc",
  "nom de domaine .ma", "réservation nom de domaine Maroc", "site web WordPress Casablanca",
  "intégration Google Maps site web", "Google Business Profile Casablanca", "UI UX design Maroc",
  "logo et identité visuelle web", "sécurité site web cybersécurité", "site web multilingue français arabe",
  "intégration WhatsApp site web", "audit SEO gratuit Maroc", "Google Analytics configuration",
];

export const KW_VILLES = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Kénitra", "Mohammedia", "Meknès", "Berrechid", "Settat", "El Jadida", "Oujda", "Tétouan", "Salé"]
  .flatMap((v) => [`création site web ${v}`, `développeur web ${v}`, `agence web ${v}`]);

export const KW_SECTEURS = [
  "site web hôtel Maroc", "site web riad Maroc", "site web restaurant Casablanca", "site web pressing Casablanca",
  "site web clinique Maroc", "site web cabinet médical", "site web avocat Maroc", "site web architecte Maroc",
  "site web dentiste Maroc", "site web immobilier Maroc", "site réservation en ligne Maroc",
];

export const KW_EN = [
  "web developer Morocco", "website design Casablanca", "freelance web developer Morocco",
  "custom web application development Morocco", "e-commerce website Morocco", "website cost Morocco",
];

export const KW_AR = [
  "تصميم مواقع الويب المغرب", "إنشاء موقع إلكتروني الدار البيضاء", "برمجة تطبيقات الويب المغرب",
  "متجر إلكتروني المغرب", "ثمن تصميم موقع ويب في المغرب", "sayb site web Maroc",
];

export const KW_ALL = uniq([...KW_SECTEURS, ...KW_EN, ...KW_AR, ...KW_CREATION, ...KW_VITRINE, ...KW_ECOMMERCE, ...KW_APPLICATION, ...KW_SERVICES_WEB, ...KW_VILLES]);

export const kw = (...groups: string[][]) => uniq(groups.flat()).join(", ");
