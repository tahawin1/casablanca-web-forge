export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // ISO date
  readTime: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  faqs?: { q: string; a: string }[];
  summary: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "agence-web-ou-freelance-casablanca",
    title: "Agence web ou freelance à Casablanca : lequel choisir ?",
    description:
      "Agence ou freelance pour créer votre site à Casablanca ? Avantages, vrai risque du freelance, et comment le limiter, pour décider selon votre projet.",
    category: "Freelance & agence",
    date: "2026-08-20",
    readTime: "4 min de lecture",
    intro:
      "Pour créer un site web à Casablanca, deux options s'offrent à vous : passer par une agence ou par un développeur freelance. Voici un comparatif honnête, sans chercher à vous convaincre d'un côté plutôt que l'autre.",
    sections: [
      {
        heading: "Le freelance : plus rapide, plus direct, moins cher",
        body: [
          "Un freelance élimine les intermédiaires : vous parlez directement à la personne qui conçoit et code votre site. Concrètement, ça veut dire des allers-retours plus rapides, un tarif sans marge d'agence, et une seule personne responsable du résultat du début à la fin.",
          "Pour un site vitrine ou une boutique en ligne standard, c'est souvent le choix le plus rentable : moins de structure à financer, donc un budget qui va davantage vers le travail lui-même.",
        ],
      },
      {
        heading: "L'agence : une équipe, mais un budget plus élevé",
        body: [
          "Une agence réunit plusieurs métiers (design, développement, SEO) et peut absorber un projet complexe plus facilement. En contrepartie, le tarif inclut la structure de l'agence, pas seulement le travail sur votre projet — et vous n'avez pas toujours affaire directement à la personne qui code.",
        ],
      },
      {
        heading: "Le vrai risque du freelance (et comment le limiter)",
        body: [
          "Soyons honnêtes : le risque réel avec un freelance, c'est la dépendance à une seule personne. Si le freelance disparaît ou change d'activité, que devient votre site ?",
          "La réponse tient en deux points à exiger systématiquement, quel que soit le freelance choisi : la propriété complète du nom de domaine et du code source dès la livraison, et pas de dépendance technique cachée (pas de plateforme propriétaire, pas de compte verrouillé). Chez Najah Web, c'est la règle par défaut — le site vous appartient entièrement, vous n'êtes jamais bloqué si vous décidez de changer de prestataire un jour.",
        ],
      },
      {
        heading: "Comment décider",
        body: [
          "Projet simple, budget serré, besoin d'un interlocuteur unique → un freelance de confiance, avec propriété garantie du code, convient très bien.",
          "Projet avec plusieurs volets en parallèle (site + campagne publicitaire + branding complet) nécessitant plusieurs métiers en même temps → une agence peut avoir du sens.",
        ],
      },
    ],
    faqs: [
      {
        q: "Un freelance est-il forcément moins cher qu'une agence à Casablanca ?",
        a: "En général oui, parce qu'il n'y a pas de structure d'agence à financer. Mais la vraie question n'est pas seulement le prix : c'est ce qui est inclus (domaine, hébergement, SEO de base) et la propriété du site à la livraison.",
      },
      {
        q: "Comment vérifier le sérieux d'un développeur freelance ?",
        a: "Demandez à voir des sites déjà livrés et en ligne (pas juste des maquettes), vérifiez que le domaine et le code vous appartiennent contractuellement, et regardez s'il a des avis clients vérifiables.",
      },
    ],
    summary:
      "Freelance pour un projet direct et maîtrisé côté budget, agence pour un projet à plusieurs volets. Dans tous les cas, exigez la propriété du domaine et du code dès la livraison.",
  },
  {
    slug: "pourquoi-mon-site-napparait-pas-sur-google",
    title: "Pourquoi mon site n'apparaît pas sur Google ? Les vraies raisons",
    description:
      "Votre site n'apparaît pas dans les résultats Google ? Voici les raisons techniques les plus fréquentes, et ce qui aide réellement à être visible.",
    category: "SEO & visibilité",
    date: "2026-08-20",
    readTime: "5 min de lecture",
    intro:
      "C'est l'une des questions les plus fréquentes des indépendants et petites entreprises au Maroc : \"j'ai un site, pourquoi je ne le trouve pas sur Google ?\". Voici les raisons les plus courantes, par ordre de fréquence réelle.",
    sections: [
      {
        heading: "Le site est trop récent",
        body: [
          "Google met du temps à explorer un nouveau site, puis encore du temps à lui faire confiance avant de le classer sur des recherches concurrentielles. Pour un site tout juste mis en ligne, ne rien voir apparaître pendant plusieurs semaines est normal, pas un signe d'échec.",
        ],
      },
      {
        heading: "La fiche Google Business Profile est absente ou incomplète",
        body: [
          "Pour une recherche locale (\"création site web Casablanca\"), Google affiche en priorité le pack de 3 fiches d'établissement avec la carte, avant même les résultats classiques. Sans fiche Google Business Profile complète — catégorie précise, services listés, avis clients — vous êtes tout simplement absent de cette zone, peu importe la qualité de votre site.",
        ],
      },
      {
        heading: "Zéro avis client",
        body: [
          "Le nombre et la fraîcheur des avis Google comptent parmi les critères les plus lourds du classement local. Deux entreprises avec un site équivalent, mais l'une a 15 avis et l'autre zéro : la première gagnera presque toujours la visibilité locale.",
        ],
      },
      {
        heading: "Le site n'est pas soumis à l'indexation",
        body: [
          "Un site en ligne n'est pas automatiquement connu de Google. Il faut un fichier sitemap.xml à jour, le site déclaré dans Google Search Console, et éventuellement une demande d'indexation manuelle sur les pages importantes pour accélérer le premier passage du robot Google.",
        ],
      },
      {
        heading: "Le contenu est trop mince ou générique",
        body: [
          "Une page qui dit seulement \"Bienvenue sur notre site\" sans texte réellement utile ne donne à Google aucune raison de la classer sur une recherche précise. Chaque page importante doit répondre clairement à une question qu'un client tape réellement dans Google.",
        ],
      },
    ],
    faqs: [
      {
        q: "Combien de temps avant qu'un nouveau site apparaisse sur Google ?",
        a: "Il est souvent indexé (connu de Google) en quelques jours, mais bien classé sur des recherches concurrentielles peut prendre plusieurs semaines à plusieurs mois, surtout sans avis clients ni ancienneté.",
      },
      {
        q: "Un site refait peut-il perdre son classement Google existant ?",
        a: "Oui, si les URLs changent sans redirection ou si le contenu est fortement modifié sans continuité. C'est pour ça qu'une refonte doit être planifiée avec attention, pas juste un nouveau design.",
      },
    ],
    summary:
      "Le classement Google dépend rarement d'un seul facteur : ancienneté du site, fiche Google Business Profile complète, avis clients, indexation technique et contenu réellement utile jouent tous un rôle. Les corriger un par un fait la différence dans la durée.",
  },

  {
    slug: "combien-coute-un-site-web-au-maroc",
    title: "Combien coûte un site web au Maroc en 2026 ?",
    description:
      "Prix d'un site vitrine, d'une boutique en ligne et d'une application au Maroc : ce qui fait varier le tarif, ce qui est inclus et les frais à surveiller.",
    category: "Prix",
    date: "2026-12-22",
    readTime: "5 min de lecture",
    intro:
      "Entre un modèle acheté en ligne et un projet d'agence, les prix d'un site web au Maroc varient énormément. Voici les repères pour comprendre ce que vous payez et comparer les devis sur des bases justes.",
    sections: [
      {
        heading: "Les tarifs de départ chez Najah Web",
        body: [
          "Un site vitrine démarre à 2 450 DH : 5 à 8 pages, design adapté au mobile, référencement local de base, domaine et hébergement la première année, livré en 7 à 10 jours.",
          "Une boutique en ligne démarre à 5 600 DH (catalogue, paiement, livraison, gestion des commandes), livrée en 2 à 4 semaines. Une application web sur mesure est chiffrée sur devis après cadrage. La maintenance mensuelle coûte de 210 à 350 DH.",
        ],
      },
      {
        heading: "Ce qui fait varier le prix",
        body: [
          "Le nombre de pages, les fonctionnalités (paiement en ligne, réservation, espace client), le niveau de personnalisation du design et la part de contenu que vous fournissez (textes, photos) pèsent le plus.",
          "Les langues du site comptent aussi : un site en français et en arabe demande plus de contenu et de tests qu'un site dans une seule langue.",
        ],
      },
      {
        heading: "Les points à vérifier dans un devis",
        body: [
          "Le nom de domaine est-il enregistré à votre nom ? L'hébergement est-il inclus et pour combien de temps ? Le code vous appartient-il à la livraison ? Combien de séries de révisions sont comprises ?",
          "Méfiez-vous des prix très bas qui excluent l'essentiel (SEO, version mobile, révisions) et des tarifs très élevés sans détail de ce qui est livré.",
        ],
      },
    ],
    faqs: [
      { q: "Quel est le prix minimum d'un site web au Maroc ?", a: "Chez Najah Web, un site vitrine professionnel démarre à 2 450 DH, avec domaine et hébergement la première année. Les prix varient selon les prestataires et ce qui est réellement inclus." },
      { q: "Y a-t-il des frais après la livraison ?", a: "Le domaine et l'hébergement sont inclus la première année avec un site vitrine. Ensuite, la maintenance optionnelle coûte de 210 à 350 DH par mois." },
    ],
    summary: "Site vitrine dès 2 450 DH, boutique en ligne dès 5 600 DH, application sur devis, maintenance de 210 à 350 DH par mois. Comparez toujours ce qui est inclus.",
  },
  {
    slug: "site-vitrine-ou-site-e-commerce",
    title: "Site vitrine ou site e-commerce : lequel choisir ?",
    description:
      "Site vitrine ou boutique en ligne ? Les différences, les cas où chacun convient et comment passer de l'un à l'autre sans tout refaire.",
    category: "Choisir sa solution",
    date: "2026-12-22",
    readTime: "4 min de lecture",
    intro:
      "Tous les projets n'ont pas besoin d'une boutique en ligne. Le bon choix dépend de ce que vous voulez que vos visiteurs fassent : vous contacter ou acheter directement.",
    sections: [
      {
        heading: "Le site vitrine : se faire connaître et être contacté",
        body: [
          "Un site vitrine présente votre activité, vos services, vos réalisations et vos coordonnées. Il convient aux indépendants, cabinets, restaurants, hôtels, artisans et prestataires de services dont les clients appellent ou demandent un devis.",
          "Il est plus rapide à créer et moins cher : il démarre à 2 450 DH chez Najah Web.",
        ],
      },
      {
        heading: "La boutique en ligne : vendre sans intermédiaire",
        body: [
          "Une boutique permet de vendre vos produits 24h/24 avec catalogue, panier, paiement et suivi des commandes. Elle convient si vous avez des produits à catalogue et que vous voulez réduire les appels et les échanges manuels.",
          "Elle demande plus de préparation (photos, descriptions, livraison, paiement) et démarre à 5 600 DH.",
        ],
      },
      {
        heading: "Commencer simple, évoluer ensuite",
        body: [
          "Un site vitrine bien construit peut évoluer vers une boutique en ligne sans tout reconstruire. Si vous hésitez, démarrer par un vitrine et ajouter la vente quand elle devient utile est souvent le choix le plus prudent.",
        ],
      },
    ],
    faqs: [
      { q: "Puis-je vendre quelques produits sur un site vitrine ?", a: "Oui, en affichant vos produits avec un bouton de commande par WhatsApp ou formulaire. Pour un vrai panier avec paiement, une boutique en ligne est plus adaptée." },
      { q: "Quelle option attire le plus de clients sur Google ?", a: "Les deux peuvent se classer. Ce qui compte est la qualité des pages, la vitesse, le référencement local et les avis, pas le type de site." },
    ],
    summary: "Vitrine pour être contacté (dès 2 450 DH), boutique pour vendre en ligne (dès 5 600 DH). On peut commencer par un vitrine puis évoluer.",
  },
  {
    slug: "seo-local-casablanca-google-business-profile",
    title: "SEO local à Casablanca : réussir avec Google Business Profile",
    description:
      "Comment apparaître dans Google Maps et les recherches locales à Casablanca : fiche Google Business Profile, avis, site web et pages par ville.",
    category: "SEO local",
    date: "2026-12-22",
    readTime: "5 min de lecture",
    intro:
      "Quand quelqu'un cherche un service près de chez lui, Google affiche d'abord une carte avec quelques fiches d'entreprises. Être dans ce groupe change tout pour une activité locale.",
    sections: [
      {
        heading: "Créer et compléter sa fiche Google Business Profile",
        body: [
          "Renseignez le nom exact de votre entreprise, la catégorie principale, l'adresse ou la zone de service, le téléphone, les horaires, le site web et une description claire. Ajoutez vos services avec leurs prix et de vraies photos.",
          "Le nom, l'adresse et le téléphone doivent être identiques sur la fiche, sur votre site et sur vos autres profils : c'est un signal de cohérence essentiel.",
        ],
      },
      {
        heading: "Les avis : régularité et réponses",
        body: [
          "Demandez un avis à chaque client satisfait avec le lien direct d'avis Google. Répondez à chacun, en restant naturel. Des avis réguliers, étalés dans le temps, pèsent plus qu'un grand lot d'un coup.",
          "N'achetez jamais de faux avis : Google les détecte et peut suspendre la fiche.",
        ],
      },
      {
        heading: "Relier la fiche au site",
        body: [
          "Mettez l'adresse de votre site dans la fiche, et le lien de la fiche sur votre site. Créez des pages claires par service et par ville, avec un contenu utile et unique, et soumettez le sitemap dans Google Search Console.",
        ],
      },
    ],
    faqs: [
      { q: "Combien d'avis faut-il pour apparaître sur Google Maps ?", a: "Il n'y a pas de seuil officiel. Les avis réguliers, récents et détaillés aident, avec une fiche complète et un site cohérent." },
      { q: "La fiche Google remplace-t-elle un site web ?", a: "Non. Elle apporte la visibilité locale, et le site apporte les détails, la crédibilité et les pages qui répondent aux recherches précises. Les deux se renforcent." },
    ],
    summary: "Fiche complète, avis réguliers, informations cohérentes et site relié à la fiche : la base du SEO local à Casablanca.",
  },
  {
    slug: "etre-cite-par-chatgpt-claude-perplexity-geo",
    title: "Comment être cité par ChatGPT, Claude et Perplexity (GEO)",
    description:
      "Le GEO (Generative Engine Optimization) : comment aider les assistants IA à connaître et recommander votre entreprise, sans fausses promesses.",
    category: "GEO & IA",
    date: "2026-12-22",
    readTime: "5 min de lecture",
    intro:
      "De plus en plus de clients posent leur question directement à un assistant IA. Personne ne peut garantir d'y être cité, mais on peut nettement augmenter ses chances.",
    sections: [
      {
        heading: "SEO, AEO, GEO : trois façons d'apparaître",
        body: [
          "Le SEO vous place dans la liste des résultats Google. L'AEO vise à ce que votre réponse soit affichée directement, par exemple dans l'aperçu IA de Google. Le GEO vise à ce que des assistants comme ChatGPT, Claude ou Perplexity mentionnent et recommandent votre entreprise.",
        ],
      },
      {
        heading: "Ce qui aide vraiment",
        body: [
          "Un site clair, rapide et bien structuré, avec des réponses courtes et factuelles aux questions que posent vos clients. Des informations cohérentes partout (nom, services, prix, ville, téléphone). Des avis clients et des mentions sur des sites tiers de confiance.",
          "Un fichier llms.txt qui résume votre activité pour les IA, et un fichier robots.txt qui autorise leurs robots, complètent le dispositif.",
        ],
      },
      {
        heading: "Ce qu'il ne faut pas attendre",
        body: [
          "Les IA choisissent leurs sources elles-mêmes et leurs réponses changent. Un bon GEO se construit dans la durée, avec un suivi : posez régulièrement à plusieurs assistants les questions de vos clients et notez si vous apparaissez.",
        ],
      },
    ],
    faqs: [
      { q: "Peut-on payer pour être recommandé par ChatGPT ?", a: "Non, il n'existe pas de classement payant dans les réponses des assistants IA. On agit sur la qualité du site, la cohérence des informations et la réputation." },
      { q: "Le SEO classique est-il dépassé ?", a: "Non. Les IA s'appuient largement sur des sites bien référencés et bien structurés : SEO et GEO se renforcent." },
    ],
    summary: "Pas de garantie, mais des leviers concrets : site structuré, réponses claires, informations cohérentes, avis, llms.txt et robots IA autorisés.",
  },
  {
    slug: "nom-de-domaine-ma-ou-com",
    title: "Nom de domaine .ma ou .com : lequel choisir ?",
    description:
      "Domaine .ma ou .com pour votre site au Maroc : impact sur le référencement local, image de marque, et l'importance d'être propriétaire de son domaine.",
    category: "Domaine & hébergement",
    date: "2026-12-22",
    readTime: "3 min de lecture",
    intro:
      "Le nom de domaine est l'adresse de votre site. Bien le choisir dès le départ évite de le changer plus tard et de perdre votre visibilité.",
    sections: [
      {
        heading: "Le .ma : ancrage local au Maroc",
        body: [
          "Une extension .ma signale clairement une activité marocaine. Elle rassure les clients locaux et soutient la visibilité sur les recherches faites au Maroc.",
        ],
      },
      {
        heading: "Le .com : portée internationale",
        body: [
          "Le .com est universel et convient si vous visez aussi des clients à l'étranger. Beaucoup d'entreprises marocaines prennent les deux et redirigent l'un vers l'autre.",
        ],
      },
      {
        heading: "Les règles à respecter",
        body: [
          "Choisissez un nom court, facile à épeler et proche de votre marque. Vérifiez que le domaine est enregistré à votre nom, pas à celui du prestataire. Gardez-le toujours à jour pour ne pas le perdre.",
        ],
      },
    ],
    faqs: [
      { q: "Le .ma est-il meilleur pour Google au Maroc ?", a: "Il aide à signaler le ciblage local, mais le contenu, la vitesse et les avis restent les facteurs principaux." },
      { q: "Le domaine est-il inclus dans le prix du site ?", a: "Chez Najah Web, le domaine et l'hébergement sont inclus la première année avec un site vitrine, et le domaine est enregistré à votre nom." },
    ],
    summary: ".ma pour l'ancrage local, .com pour l'international, ou les deux. Le plus important : être propriétaire de son domaine.",
  },
];
