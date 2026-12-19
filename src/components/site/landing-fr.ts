import { mk, type LandingPage } from "./landing-types";

const SITE_F = "Devis gratuit sous 24h.";
const q = (n: string) => ({
  q: `Combien coûte ${n} ?`,
  a: `Le prix dépend du nombre de pages, des fonctionnalités et de vos contenus. Un site vitrine démarre à 2 450 DH, une boutique en ligne à 5 600 DH, et un projet sur mesure est chiffré sur devis. ${SITE_F}`,
});

// ---------- Services web ----------
export const frServices: LandingPage[] = [
  mk({
    group: "service", slug: "referencement-ia-geo-aeo-maroc", eyebrow: "SEO · AEO · GEO", accent: "violet", extra: "seo-aeo-geo",
    title: "Être visible sur Google et dans les IA : SEO, AEO et GEO au Maroc",
    intro: "Vos clients ne cherchent plus seulement sur Google : ils posent aussi la question à ChatGPT, Claude, Perplexity ou à l'aperçu IA de Google. Je prépare votre site pour apparaître dans la liste, être cité comme réponse et être mentionné par les IA.",
    price: "sur devis", delay: "résultats progressifs",
    features: ["Audit de visibilité : Google, aperçus IA et assistants (ChatGPT, Claude, Perplexity, Gemini)", "SEO : balises, vitesse, pages par service et par ville, Google Business Profile", "AEO : blocs de réponse courts, FAQ et données structurées (FAQPage, Service, Breadcrumb)", "GEO : fichiers llms.txt, présentation claire et cohérente de votre entreprise, accès autorisé aux robots IA", "Contenus factuels et utiles, que les IA peuvent citer sans les déformer", "Suivi : Google Search Console et tests de questions réelles posées aux IA"],
    faqs: [
      { q: "Quelle est la différence entre SEO, AEO et GEO ?", a: "Le SEO vous place dans la liste des résultats Google. L'AEO (Answer Engine Optimization) vise à ce que votre réponse soit affichée directement, par exemple dans l'aperçu IA de Google. Le GEO (Generative Engine Optimization) vise à ce que des IA comme ChatGPT, Claude ou Perplexity mentionnent et recommandent votre entreprise." },
      { q: "Peut-on garantir d'être cité par ChatGPT ou Claude ?", a: "Non, personne ne peut le garantir : les IA choisissent leurs sources elles-mêmes. On peut en revanche augmenter nettement vos chances avec un site clair, des informations cohérentes, des avis clients et des contenus que les IA savent lire et citer." },
      { q: "Le SEO classique est-il encore utile ?", a: "Oui, c'est la base. Les IA s'appuient largement sur des sites bien référencés et bien structurés. SEO, AEO et GEO se renforcent mutuellement." },
    ],
    t: "SEO, AEO et GEO au Maroc : être visible sur Google et dans les IA | Najah Web", d: "Soyez dans la liste Google, cité en réponse et mentionné par ChatGPT, Claude et Perplexity. SEO, AEO et GEO au Maroc par un développeur web à Casablanca. Audit gratuit.",
    k: ["GEO Maroc", "AEO Maroc", "référencement IA Maroc", "référencement ChatGPT", "être cité par ChatGPT", "optimisation moteurs génératifs", "SEO IA Casablanca", "AI Overview Google SEO", "llms.txt", "visibilité IA entreprise Maroc"],
    alt: { en: "/en/ai-search-visibility-seo-geo-morocco" },
  }),
  mk({
    group: "service", slug: "developpeur-web-freelance-maroc", eyebrow: "Développeur freelance",
    title: "Développeur web freelance au Maroc",
    intro: "Un seul interlocuteur, de l'idée à la mise en ligne : je suis développeur web freelance à Casablanca et je réalise votre site vitrine, votre boutique en ligne ou votre application sur mesure, avec un prix clair et un devis sous 24h.",
    features: ["Un interlocuteur unique pendant tout le projet", "Prix fixe annoncé, sans frais cachés", "Site vitrine dès 2 450 DH, boutique en ligne dès 5 600 DH", "Communication directe par téléphone et WhatsApp", "Le site, le nom de domaine et le code vous appartiennent", "Maintenance possible de 210 à 350 DH par mois"],
    faqs: [
      { q: "Pourquoi choisir un développeur freelance plutôt qu'une agence ?", a: "Vous échangez directement avec la personne qui réalise le travail, sans intermédiaire ni frais de structure. C'est idéal pour les projets de petite et moyenne taille." },
      { q: "Travaillez-vous avec des clients hors de Casablanca ?", a: "Oui, partout au Maroc et à l'international, à distance par téléphone, WhatsApp et visioconférence." },
    ],
    t: "Développeur web freelance au Maroc | Casablanca | Najah Web", d: "Développeur web freelance au Maroc, basé à Casablanca : sites vitrines dès 2 450 DH, boutiques en ligne et applications sur mesure. Devis gratuit sous 24h.",
    k: ["développeur web freelance Maroc", "développeur web freelance Casablanca", "freelance web Maroc", "webmaster freelance Casablanca", "développeur web Maroc", "recruter développeur web Maroc"],
    alt: { en: "/en/freelance-web-developer-morocco" },
  }),
  mk({
    group: "service", slug: "conception-site-web-maroc", eyebrow: "Conception web",
    title: "Conception de site web au Maroc",
    intro: "De la maquette au site en ligne : j'analyse votre activité, je conçois l'arborescence, le design et les contenus, puis je développe un site rapide, adapté au mobile et pensé pour être trouvé sur Google.",
    features: ["Analyse du besoin, de la cible et des concurrents", "Arborescence et parcours pensés pour la conversion", "Maquette validée avant le développement", "Développement rapide et adapté mobile", "Balises SEO, sitemap et données structurées", "Formation à la prise en main"],
    faqs: [
      { q: "En quoi consiste la conception d'un site web ?", a: "C'est l'étape qui précède le développement : définir les pages, le message, le design et le parcours du visiteur, afin que le site serve réellement votre activité." },
      q("la conception d'un site web au Maroc"),
    ],
    t: "Conception de site web au Maroc | Najah Web", d: "Conception de site web au Maroc : analyse, maquette, design et développement d'un site rapide et optimisé SEO. Développeur web à Casablanca, devis gratuit sous 24h.",
    k: ["conception site web Maroc", "conception site internet Casablanca", "conception de site web professionnel", "design site web Maroc", "maquette site web", "web designer Casablanca"],
  }),
  mk({
    group: "service", slug: "creation-site-wordpress-maroc", eyebrow: "WordPress",
    title: "Création de site WordPress au Maroc",
    intro: "Un site WordPress que vous pouvez modifier vous-même : pages, articles de blog, images. Je le configure, le sécurise, l'optimise pour la vitesse et le référencement, puis je vous forme à sa gestion.",
    features: ["Installation et configuration complètes", "Thème adapté mobile et personnalisé à votre image", "Extensions SEO, sécurité et sauvegardes", "Optimisation de la vitesse (cache, images)", "Espace d'administration simple à utiliser", "Formation et support après livraison"],
    faqs: [
      { q: "Pourquoi choisir WordPress pour mon site ?", a: "WordPress permet de modifier vous-même vos contenus sans développeur et dispose de nombreuses extensions. C'est un bon choix pour un site vitrine ou un blog que vous mettez régulièrement à jour." },
      { q: "Un site WordPress est-il sécurisé ?", a: "Il l'est si les mises à jour, les sauvegardes et la configuration sont suivies. Je le sécurise à la livraison et la maintenance mensuelle assure le suivi." },
      q("un site WordPress au Maroc"),
    ],
    t: "Création de site WordPress au Maroc | Najah Web", d: "Création de site WordPress au Maroc : site modifiable par vous-même, rapide, sécurisé et optimisé SEO. Développeur à Casablanca, devis gratuit sous 24h.",
    k: ["site WordPress Maroc", "création site WordPress Casablanca", "développeur WordPress Maroc", "WordPress freelance Casablanca", "WooCommerce Maroc", "thème WordPress Maroc"],
  }),
  mk({
    group: "service", slug: "creation-landing-page-maroc", eyebrow: "Landing page",
    title: "Création de landing page au Maroc",
    intro: "Une page unique, claire et rapide, conçue pour un seul objectif : générer des appels, des messages WhatsApp ou des demandes de devis. Idéale pour une campagne Google Ads ou Facebook et pour lancer une offre.",
    price: "sur devis", delay: "livraison rapide",
    features: ["Message et appel à l'action centrés sur un objectif", "Bouton d'appel et WhatsApp visibles sur mobile", "Chargement ultra rapide", "Formulaire de contact avec notification", "Suivi des conversions (Google Analytics)", "Compatible campagnes Google Ads et Facebook Ads"],
    faqs: [
      { q: "Quelle différence entre une landing page et un site vitrine ?", a: "Une landing page est une page unique orientée vers une action précise. Un site vitrine présente l'ensemble de votre activité sur plusieurs pages." },
      { q: "Une landing page peut-elle être bien référencée sur Google ?", a: "Oui pour une requête précise, à condition d'avoir un contenu utile et une page rapide. Pour une visibilité plus large, un site de plusieurs pages est préférable." },
    ],
    t: "Création de landing page au Maroc | Najah Web", d: "Création de landing page au Maroc : page de conversion rapide pour vos campagnes Google Ads et Facebook, appels et WhatsApp.",
    k: ["landing page Maroc", "création landing page Casablanca", "page de conversion", "landing page Google Ads Maroc", "page d'atterrissage"],
  }),
  mk({
    group: "service", slug: "maintenance-site-web-casablanca", eyebrow: "Maintenance", accent: "amber",
    title: "Maintenance de site web à Casablanca",
    intro: "Votre site reste rapide, sécurisé et à jour sans que vous ayez à y penser : sauvegardes, mises à jour, surveillance, corrections et petites modifications de contenu, pour un forfait mensuel simple.",
    price: "210 à 350 DH / mois", delay: "démarrage immédiat",
    features: ["Hébergement, nom de domaine et certificat SSL", "Sauvegardes régulières et restauration", "Mises à jour de sécurité", "Surveillance de la disponibilité du site", "Corrections de bugs", "Petites modifications de contenu sur demande"],
    faqs: [
      { q: "Que comprend la maintenance mensuelle ?", a: "Hébergement, sauvegardes, mises à jour, surveillance et support. Le forfait est de 210 à 350 DH par mois selon la taille du site." },
      { q: "Puis-je faire maintenir un site que vous n'avez pas créé ?", a: "Oui, après un rapide audit de votre site, je peux en assurer la maintenance ou le migrer vers un hébergement plus fiable." },
    ],
    t: "Maintenance de site web à Casablanca dès 210 DH/mois | Najah Web", d: "Maintenance de site web à Casablanca : sauvegardes, mises à jour, sécurité et support pour 210 à 350 DH par mois. Développeur web freelance.",
    k: ["maintenance site web Casablanca", "maintenance site internet Maroc", "infogérance site web", "mise à jour site web", "support site web Maroc", "sauvegarde site web"],
  }),
  mk({
    group: "service", slug: "hebergement-nom-de-domaine-maroc", eyebrow: "Hébergement & domaine",
    title: "Hébergement web et nom de domaine .ma au Maroc",
    intro: "Je m'occupe de l'achat de votre nom de domaine (.ma, .com ou autre), de l'hébergement rapide et sécurisé, du certificat SSL et des e-mails professionnels, pour que votre site soit en ligne sans démarche de votre part.",
    features: ["Choix et enregistrement du nom de domaine à votre nom", "Hébergement rapide et sécurisé", "Certificat SSL (https) inclus", "Adresses e-mail professionnelles (contact@votre-domaine)", "Sauvegardes automatiques", "Domaine et hébergement inclus la première année avec un site vitrine"],
    faqs: [
      { q: "Le nom de domaine m'appartient-il ?", a: "Oui, le nom de domaine est enregistré à votre nom. Vous restez propriétaire et pouvez changer de prestataire à tout moment." },
      { q: "Faut-il un nom de domaine .ma ?", a: "Le .ma renforce votre ancrage local au Maroc, le .com convient à une activité internationale. Je vous conseille selon votre cible." },
    ],
    t: "Hébergement web et nom de domaine .ma au Maroc | Najah Web", d: "Hébergement de site web et nom de domaine .ma au Maroc : domaine à votre nom, SSL, e-mails pro et sauvegardes. Inclus la première année avec un site vitrine.",
    k: ["hébergement site web Maroc", "nom de domaine .ma", "réservation nom de domaine Maroc", "hébergement web Casablanca", "e-mail professionnel Maroc", "certificat SSL Maroc"],
  }),
  mk({
    group: "service", slug: "referencement-seo-casablanca", eyebrow: "SEO", accent: "amber",
    title: "Référencement SEO à Casablanca et au Maroc",
    intro: "Être trouvé sur Google quand vos clients vous cherchent : audit technique, choix des mots-clés, optimisation des pages, SEO local avec Google Business Profile et création de contenus utiles.",
    price: "sur devis", delay: "résultats progressifs",
    features: ["Audit SEO technique du site existant", "Recherche de mots-clés adaptés au Maroc", "Optimisation des titres, balises et contenus", "SEO local : Google Business Profile et pages par ville", "Vitesse et Core Web Vitals", "Suivi dans Google Search Console"],
    faqs: [
      { q: "Combien de temps pour apparaître sur Google ?", a: "Les premiers effets se voient généralement après quelques semaines et les résultats solides après plusieurs mois. Le délai dépend de la concurrence et de la qualité du site." },
      { q: "Pouvez-vous garantir la première place ?", a: "Non, personne ne peut honnêtement garantir une position sur Google. Je m'engage sur un travail technique et éditorial rigoureux et un suivi mesurable." },
      { q: "Faites-vous un audit SEO gratuit ?", a: "Oui, un premier diagnostic de votre site est gratuit. Il identifie les blocages principaux avant tout devis." },
    ],
    t: "Référencement SEO à Casablanca | Agence SEO Maroc | Najah Web", d: "Référencement SEO à Casablanca et au Maroc : audit, mots-clés, SEO local et contenus pour être trouvé sur Google. Consultant SEO freelance, audit gratuit.",
    k: ["référencement SEO Casablanca", "agence SEO Maroc", "consultant SEO freelance Maroc", "SEO local Casablanca", "audit SEO gratuit Maroc", "optimisation SEO site web", "référencement naturel Maroc"],
  }),
  mk({
    group: "service", slug: "securisation-site-web-maroc", eyebrow: "Sécurité",
    title: "Sécurisation de site web au Maroc",
    intro: "Formé en cybersécurité, je sécurise votre site : audit des failles, protection contre le piratage, sauvegardes, mises à jour et remise en état d'un site infecté.",
    price: "sur devis", delay: "selon l'audit",
    features: ["Audit de sécurité du site", "Mise à jour du code et des extensions", "Protection contre les attaques courantes", "Certificat SSL et en-têtes de sécurité", "Sauvegardes et plan de restauration", "Nettoyage d'un site piraté"],
    faqs: [
      { q: "Mon site a été piraté, pouvez-vous le réparer ?", a: "Oui : analyse de l'intrusion, nettoyage, correction de la faille d'origine puis renforcement pour éviter une récidive." },
      { q: "Comment savoir si mon site est vulnérable ?", a: "Un audit de sécurité identifie les versions obsolètes, les mauvaises configurations et les failles connues. Un premier diagnostic peut être réalisé sur demande." },
    ],
    t: "Sécurisation de site web au Maroc | Audit et protection | Najah Web", d: "Sécurisation de site web au Maroc : audit de sécurité, protection anti-piratage, sauvegardes et nettoyage de site piraté par un développeur formé en cybersécurité.",
    k: ["sécurisation site web Maroc", "cybersécurité site web", "site piraté réparation Maroc", "audit sécurité site web", "protection site internet", "SSL https site web"],
  }),
  mk({
    group: "service", slug: "site-web-responsive-maroc", eyebrow: "Responsive",
    title: "Site web responsive au Maroc, adapté au mobile",
    intro: "La majorité de vos visiteurs arrivent depuis un téléphone. Je conçois des sites qui s'affichent parfaitement sur mobile, tablette et ordinateur, avec des boutons d'appel et WhatsApp accessibles d'un geste.",
    features: ["Design pensé d'abord pour le mobile", "Affichage parfait sur tous les écrans", "Boutons d'appel et WhatsApp toujours accessibles", "Chargement rapide même en 4G", "Images optimisées (WebP)", "Test sur plusieurs appareils avant livraison"],
    faqs: [
      { q: "Pourquoi un site responsive est-il indispensable ?", a: "Google classe les sites d'après leur version mobile et vos clients consultent surtout depuis leur téléphone. Un site non adapté perd des visiteurs et du référencement." },
      { q: "Mon ancien site peut-il devenir responsive ?", a: "Dans la plupart des cas, une refonte est plus efficace et durable qu'une adaptation de l'ancien site." },
    ],
    t: "Site web responsive au Maroc, adapté mobile | Najah Web", d: "Création de site web responsive au Maroc : affichage parfait sur mobile, tablette et ordinateur, rapide et optimisé pour Google. Devis gratuit sous 24h.",
    k: ["site web responsive Maroc", "site adapté mobile Casablanca", "mobile first", "création site mobile Maroc"],
  }),
  mk({
    group: "service", slug: "site-web-pas-cher-maroc", eyebrow: "Tarifs accessibles",
    title: "Site web pas cher au Maroc : qualité et prix justes",
    intro: "Un site professionnel n'a pas besoin de coûter une fortune. Je propose des tarifs clairs à partir de 2 450 DH pour un site vitrine, sans frais cachés, avec domaine et hébergement la première année.",
    features: ["Tarif de départ affiché : 2 450 DH pour un site vitrine", "Domaine et hébergement inclus la première année", "Livraison en 7 à 10 jours", "2 séries de révisions incluses", "Aucun frais caché, devis détaillé", "Le site et le code vous appartiennent"],
    faqs: [
      { q: "Pourquoi un tel écart de prix entre prestataires ?", a: "Selon l'expérience, le design et ce qui est réellement inclus (SEO, révisions, hébergement), les prix varient beaucoup. Je détaille toujours ce qui est compris." },
      { q: "Y a-t-il des frais cachés ?", a: "Non. Le devis précise ce qui est inclus et ce qui ne l'est pas, par exemple la rédaction des textes ou les photos professionnelles." },
    ],
    t: "Site web pas cher au Maroc dès 2 450 DH | Najah Web", d: "Site web pas cher au Maroc : site vitrine professionnel dès 2 450 DH, domaine et hébergement inclus la première année, livraison en 7 à 10 jours.",
    k: ["site web pas cher Maroc", "création site internet pas cher", "site vitrine pas cher Maroc", "tarif site internet Casablanca", "site web économique Maroc"],
  }),
  mk({
    group: "service", slug: "devis-site-internet-maroc", eyebrow: "Devis gratuit",
    title: "Devis site internet au Maroc, gratuit sous 24h",
    intro: "Décrivez votre projet en quelques lignes par téléphone, WhatsApp ou formulaire : je vous réponds sous 24h avec un devis détaillé, un prix et un délai, sans engagement.",
    price: "gratuit", delay: "réponse sous 24h",
    features: ["Réponse sous 24h", "Prix, délai et contenu du site détaillés", "Sans engagement", "Conseil sur la solution la plus adaptée (vitrine, e-commerce, application)", "Échange par téléphone, WhatsApp ou visioconférence", "Options chiffrées séparément"],
    faqs: [
      { q: "Comment obtenir un devis ?", a: "Appelez, écrivez sur WhatsApp au +212 6 63 39 40 14 ou utilisez le formulaire de contact en décrivant votre activité et ce que vous souhaitez." },
      { q: "Que dois-je préparer avant de demander un devis ?", a: "Une idée de vos pages, vos références de sites que vous aimez et vos contenus (logo, textes, photos) si vous en avez. Sinon, nous les définissons ensemble." },
    ],
    t: "Devis site internet au Maroc, gratuit sous 24h | Najah Web", d: "Demandez votre devis site internet au Maroc : réponse sous 24h, prix et délai détaillés, sans engagement. Appel ou WhatsApp +212 6 63 39 40 14.",
    k: ["devis site internet Maroc", "devis site web Casablanca", "devis création site web gratuit", "demande de devis site web"],
  }),
];

// ---------- Applications web ----------
const app = (slug: string, eyebrow: string, title: string, intro: string, features: string[], faqs: { q: string; a: string }[], t: string, d: string, k: string[]) =>
  mk({ group: "app", slug, eyebrow, title, intro, price: "sur devis", delay: "selon le cahier des charges", accent: "violet", features, faqs, t, d, k });

export const frApps: LandingPage[] = [
  app("logiciel-gestion-sur-mesure-maroc", "Logiciel sur mesure", "Logiciel de gestion sur mesure au Maroc",
    "Facturation, clients, commandes, planning, équipes : un logiciel de gestion web développé exactement selon vos processus, accessible depuis n'importe quel appareil, sans abonnement imposé ni fonctions inutiles.",
    ["Cahier des charges élaboré avec vous", "Accès web sécurisé depuis ordinateur et mobile", "Gestion des utilisateurs et des droits", "Tableaux de bord et exports (Excel, PDF)", "Intégration avec vos outils existants", "Évolutions possibles après livraison"],
    [{ q: "Pourquoi un logiciel sur mesure plutôt qu'un logiciel du marché ?", a: "Quand vos process sont spécifiques, un outil sur mesure évite les contournements et les coûts d'abonnement. Il reste à votre image et évolue avec vous." }, { q: "Le code m'appartient-il ?", a: "Oui, le code source et l'application vous appartiennent une fois le projet livré et payé." }],
    "Logiciel de gestion sur mesure au Maroc | Najah Web", "Développement de logiciel de gestion sur mesure au Maroc : facturation, clients, commandes, planning. Application web adaptée à vos process, devis gratuit.",
    ["logiciel de gestion sur mesure Maroc", "développement logiciel Casablanca", "logiciel métier sur mesure", "application de gestion Maroc", "logiciel de facturation Maroc"]),
  app("application-gestion-stock-maroc", "Gestion de stock", "Application de gestion de stock au Maroc",
    "Suivez vos produits, entrées, sorties et seuils d'alerte en temps réel. Une application web de gestion de stock pour commerçants, distributeurs et entreprises, utilisable sur ordinateur, tablette ou téléphone.",
    ["Fiches produits, catégories et fournisseurs", "Entrées, sorties et inventaires", "Alertes de stock bas", "Historique des mouvements", "Rapports et exports", "Option : lecture de codes-barres et lien avec la caisse ou la boutique en ligne"],
    [{ q: "L'application peut-elle gérer plusieurs entrepôts ou points de vente ?", a: "Oui, la gestion multi-dépôts est possible. Elle est cadrée dans le cahier des charges." }, { q: "Peut-on la relier à une boutique en ligne ?", a: "Oui, le stock peut être synchronisé avec votre boutique pour éviter les ventes de produits épuisés." }],
    "Application de gestion de stock au Maroc | Najah Web", "Application web de gestion de stock sur mesure au Maroc : produits, entrées, sorties, alertes et rapports. Développeur à Casablanca, devis gratuit.",
    ["application de gestion de stock Maroc", "logiciel gestion de stock Casablanca", "gestion de stock en ligne", "inventaire application web"]),
  app("creation-crm-erp-sur-mesure-maroc", "CRM & ERP", "Création de CRM et d'ERP sur mesure au Maroc",
    "Centralisez clients, devis, ventes, achats et suivi d'activité dans un seul outil web. Un CRM ou un ERP léger conçu pour votre entreprise, en commençant par l'essentiel puis en ajoutant des modules.",
    ["Fichier clients et suivi des relations", "Devis, commandes et facturation", "Modules ajoutés progressivement selon vos priorités", "Droits d'accès par profil", "Tableaux de bord de pilotage", "Intégration avec e-mail, WhatsApp et comptabilité selon besoin"],
    [{ q: "Faut-il un ERP complet dès le départ ?", a: "Non. Je recommande de démarrer par les modules qui vous font gagner le plus de temps, puis d'étendre l'outil." }, { q: "Combien coûte un CRM sur mesure ?", a: "Cela dépend du périmètre. Après cadrage de votre besoin, je vous remets un devis détaillé sous 24h, gratuit et sans engagement." }],
    "Création de CRM et ERP sur mesure au Maroc | Najah Web", "Création de CRM et d'ERP sur mesure au Maroc : clients, devis, ventes, achats et pilotage dans un outil web adapté à votre entreprise. Devis gratuit.",
    ["création CRM sur mesure Maroc", "ERP sur mesure Maroc", "développement CRM Casablanca", "logiciel ERP PME Maroc", "CRM web"]),
  app("developpement-saas-maroc", "SaaS", "Développement SaaS au Maroc",
    "Vous avez une idée de service en ligne par abonnement ? Je conçois et développe votre SaaS : comptes utilisateurs, abonnements, tableau de bord, administration et déploiement, de la première version (MVP) jusqu'aux évolutions.",
    ["Cadrage et définition du MVP", "Comptes utilisateurs et authentification sécurisée", "Gestion des abonnements et paiements", "Espace administrateur", "Architecture évolutive (React, API, base de données)", "Déploiement et suivi après lancement"],
    [{ q: "Qu'est-ce qu'un MVP ?", a: "La première version minimale du produit, avec uniquement les fonctions essentielles, pour la tester rapidement auprès de vrais utilisateurs avant d'investir davantage." }, { q: "Je suis seul, puis-je me lancer ?", a: "Oui. Je peux vous accompagner du cadrage à la mise en ligne et vous conseiller sur les fonctions prioritaires." }],
    "Développement SaaS au Maroc | Najah Web", "Développement de SaaS au Maroc : MVP, comptes utilisateurs, abonnements et administration. Développeur full stack à Casablanca, devis gratuit sous 24h.",
    ["développement SaaS Maroc", "création SaaS Casablanca", "développeur full stack Maroc", "développement MVP", "startup application web Maroc"]),
  app("creation-plateforme-web-maroc", "Plateforme web", "Création de plateforme web au Maroc",
    "Marketplace, plateforme de mise en relation, annuaire, e-learning, portail clients : je construis la plateforme web qui connecte vos utilisateurs et fait tourner votre activité.",
    ["Plusieurs types d'utilisateurs avec droits distincts", "Annonces, profils, recherche et filtres", "Messagerie ou formulaires de mise en relation", "Paiement en ligne selon le modèle", "Back-office de modération", "Évolutif et sécurisé"],
    [{ q: "Quels types de plateformes développez-vous ?", a: "Annuaires, marketplaces, plateformes de réservation, e-learning, portails clients et outils collaboratifs." }, { q: "Combien de temps pour une plateforme ?", a: "Selon la complexité, de quelques semaines à quelques mois. Le planning est donné après le cahier des charges." }],
    "Création de plateforme web au Maroc | Najah Web", "Création de plateforme web sur mesure au Maroc : marketplace, annuaire, réservation, e-learning, portail clients. Développeur à Casablanca, devis gratuit.",
    ["création plateforme web Maroc", "développement marketplace Maroc", "plateforme de mise en relation", "annuaire en ligne sur mesure", "plateforme e-learning Maroc"]),
];
