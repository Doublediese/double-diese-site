/**
 * Textes de l'offre commune avec DOTS (Marielle Garagnani) :
 * page double-diese.fr/modele-economique et encart de la section Conseil sur l'accueil.
 * Activités et livrables alignés mot pour mot sur la section publiée par DOTS
 * (lartderelierlespoints.fr, page « Opéras, Orchestres et Festivals », 1er décembre 2026).
 * Pas de promotion pour l'instant : ni menu, ni bandeau d'accueil.
 */

export const modeleEconomique = {
  etiquette: "Nouveau modèle économique",
  titre: "Votre modèle économique tiendra-t-il cinq ans de plus ?",
  pourQui:
    "Pour les directions qui veulent préparer les cinq prochaines années, ou qui doivent sécuriser la saison en cours.",

  // Même image que sur le site de DOTS : le fichier se place dans public/modele-economique/
  image: {
    fichier: "modele-economique/coulisses_montage_scene.jpg",
    alt: "Coulisses d'un montage de scène, structures et éclairages suspendus",
  },

  paragraphes: [
    "Beaucoup de saisons se bâtissent aujourd'hui sur des subventions que personne ne connaît encore. J'ai vu des directeurs repousser leur programmation faute de savoir sur quoi compter, et d'autres retirer une production pour sauver l'exercice.",
    "Je mène ce travail avec Marielle Garagnani, fondatrice de DOTS, qui a conduit pendant quinze ans des programmes d'innovation pour de grands groupes, à l'échelle européenne. Nous partons de vos comptes et de vos publics pour construire des revenus durables. Dès le premier rendez-vous, nous apportons des cas réels de structures comparables en France et en Europe, et nous faisons avec vous le point sur les leviers que vous avez déjà engagés.",
  ],

  formules: {
    titre: "Deux formules",
    liste: [
      { nom: "Cap 5 ans", texte: "pour transformer le modèle." },
      { nom: "Plan d'urgence", texte: "pour agir en dix semaines." },
    ],
  },

  roles: {
    titre: "À deux",
    moi: "Ma part : la lecture de vos comptes, le mécénat, et ce que vous présenterez à votre conseil d'administration et à vos tutelles.",
    elle: "Celle de Marielle : vos publics et l'accompagnement de vos équipes.",
  },

  activites: {
    titre: "Activités",
    liste: [
      "Étude de résistance, benchmark France-Europe et checklist des leviers engagés",
      "Diagnostic du modèle et du parcours spectateur",
      "Ateliers de co-création avec équipes, publics et partenaires",
      "Dialogue avec les financeurs, le conseil d'administration et les tutelles",
      "Fidélisation, réactivation des publics et optimisation opérationnelle",
    ],
  },

  livrables: {
    titre: "Livrables",
    liste: [
      "Carte des leviers déjà engagés et de ceux à activer",
      "Scénarios chiffrés et feuille de route à 5 ans",
      "Note aux financeurs et mécènes",
      "Étude de résistance et plan d'urgence sur 10 semaines",
    ],
  },

  contact: {
    titre: "Parlons-en",
    bouton: "Écrivez-moi",
    objet: "Nouveau modèle économique",
    lienDots: {
      texte: "L'offre sur le site de DOTS",
      url: "https://lartderelierlespoints.fr/salles-operas-festivals.html",
    },
  },

  // Encart de la section Conseil, sur l'accueil
  encart: {
    etiquette: "En duo avec DOTS",
    texte:
      "Avec Marielle Garagnani, fondatrice de DOTS, j'accompagne les directions qui veulent préparer les cinq prochaines années, ou qui doivent sécuriser la saison en cours.",
    lien: "Découvrir l'offre",
  },
};
