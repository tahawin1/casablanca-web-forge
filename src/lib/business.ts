// Liens de la fiche Google Business Profile et des profils officiels.
// Renseignez-les : ils alimentent automatiquement le bouton d'avis et les données structurées.
// GOOGLE_PROFILE_URL : lien de la fiche (ex. https://maps.app.goo.gl/xxxx)
// GOOGLE_REVIEW_URL  : lien « Demander des avis » (ex. https://g.page/r/xxxx/review)
export const GOOGLE_PROFILE_URL = "https://maps.app.goo.gl/fBXTJ3u6BdzHk7TZ6";
export const GOOGLE_REVIEW_URL = "https://g.page/r/CdsT3a6s4cp8EBI/review";
export const SOCIAL_PROFILES: string[] = [
  // "https://www.linkedin.com/company/...",
  // "https://www.facebook.com/...",
  // "https://www.instagram.com/...",
  // "https://www.malt.fr/profile/...",
];
export const SAME_AS = [GOOGLE_PROFILE_URL, ...SOCIAL_PROFILES].filter(Boolean);
