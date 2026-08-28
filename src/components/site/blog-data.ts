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
];
