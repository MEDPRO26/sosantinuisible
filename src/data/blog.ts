import { isCityLaunched } from "./site";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  excerpt: string;
  intro: string;
  sections: { h2: string; paragraphs: string[]; list?: string[] }[];
  encadre: string;
  relatedServices: string[];
  faq?: { q: string; a: string }[];
  city?: "rabat" | "casablanca";
};

export const blogCategories = [
  "Dératisation",
  "Insectes",
  "Punaises de lit",
  "Cafards",
  "Prévention",
  "Professionnels",
  "Restaurants et hôtels",
  "Conseils locaux",
];

export const posts: BlogPost[] = [
  {
    slug: "reconnaitre-presence-rats-maison",
    title: "Comment reconnaître la présence de rats dans une maison ?",
    description:
      "Bruits, déjections, traces de passage : les signes qui indiquent la présence de rats dans une maison et les réflexes à adopter avant une inspection.",
    category: "Dératisation",
    date: "2026-02-10",
    excerpt:
      "Les rongeurs se signalent souvent avant d'être vus. Voici les indices les plus fiables et la marche à suivre.",
    intro:
      "Un rat se remarque rarement en plein jour. Ce sont surtout des indices indirects qui trahissent sa présence : bruits nocturnes, déjections, emballages rongés. Savoir les reconnaître permet d'agir tôt, quand la situation est encore simple à traiter.",
    sections: [
      {
        h2: "Les signes sonores",
        paragraphs: [
          "Les bruits de grattement dans les cloisons, les faux plafonds ou les combles, surtout la nuit, comptent parmi les premiers signaux. Ils se répètent souvent aux mêmes heures et aux mêmes endroits.",
        ],
      },
      {
        h2: "Les traces visibles",
        paragraphs: ["Certains indices se repèrent facilement lors d'un contrôle attentif :"],
        list: [
          "Déjections le long des murs ou derrière les meubles",
          "Emballages, sacs et câbles rongés",
          "Marques grasses le long des passages réguliers",
          "Odeur persistante dans une réserve ou un local technique",
        ],
      },
      {
        h2: "Pourquoi agir rapidement",
        paragraphs: [
          "Un couple de rongeurs peut se reproduire vite si la nourriture et les abris sont disponibles. Plus l'intervention est tardive, plus le nombre de points d'entrée à traiter augmente.",
        ],
      },
    ],
    encadre:
      "Si vous constatez plusieurs de ces signes, une inspection permet d'identifier les accès et de proposer un traitement adapté au logement.",
    relatedServices: ["deratisation", "traitement-rats-souris"],
    faq: [
      {
        q: "Les rats montent-ils dans les étages ?",
        a: "Oui, ils empruntent les gaines techniques, les câbles et les façades. La présence en étage n'est pas rare.",
      },
    ],
  },
  {
    slug: "cafards-dans-une-cuisine",
    title: "Que faire en cas de cafards dans une cuisine ?",
    description:
      "Cafards dans la cuisine : premiers réflexes, erreurs à éviter et démarche d'un traitement efficace pour un logement ou un local professionnel.",
    category: "Cafards",
    date: "2026-02-18",
    excerpt:
      "Les cafards se cachent près de la chaleur et de l'eau. Voici les réflexes utiles avant l'intervention.",
    intro:
      "Découvrir des cafards en cuisine est fréquent, en logement comme en local professionnel. La réaction des premiers jours influence largement le résultat du traitement.",
    sections: [
      {
        h2: "Les réflexes immédiats",
        paragraphs: ["Quelques gestes simples limitent l'aggravation de la situation :"],
        list: [
          "Nettoyer soigneusement les résidus alimentaires chaque soir",
          "Réduire l'humidité sous l'évier et derrière les équipements",
          "Ranger les denrées dans des contenants fermés",
          "Noter les endroits et les heures d'observation",
        ],
      },
      {
        h2: "Les erreurs fréquentes",
        paragraphs: [
          "Multiplier les produits du commerce disperse souvent les insectes vers d'autres pièces ou d'autres logements sans atteindre le foyer principal.",
        ],
      },
      {
        h2: "Comment se déroule un traitement",
        paragraphs: [
          "L'intervention commence par la localisation des zones abritées : arrière des appareils, plinthes, gaines. Le traitement cible ces zones, puis un contrôle vérifie l'évolution.",
        ],
      },
    ],
    encadre:
      "Dans un immeuble, signalez la situation au syndic : un traitement coordonné limite fortement la recolonisation.",
    relatedServices: ["traitement-cafards", "desinsectisation"],
  },
  {
    slug: "detecter-punaises-de-lit",
    title: "Comment détecter les punaises de lit ?",
    description:
      "Piqûres, taches sur les draps, mues dans les coutures : comment repérer les punaises de lit et préparer une intervention.",
    category: "Punaises de lit",
    date: "2026-03-02",
    excerpt: "Une détection précoce simplifie beaucoup le traitement. Voici où et quoi regarder.",
    intro:
      "Les punaises de lit se remarquent souvent par leurs piqûres avant d'être vues. Un examen méthodique du couchage permet de confirmer leur présence.",
    sections: [
      {
        h2: "Où regarder en priorité",
        paragraphs: ["L'inspection se concentre autour du couchage :"],
        list: [
          "Coutures et bords du matelas",
          "Sommier, lattes et pieds de lit",
          "Tête de lit et plinthes voisines",
          "Tables de chevet et textiles proches",
        ],
      },
      {
        h2: "Les indices à confirmer",
        paragraphs: [
          "Petites taches sombres sur les draps, mues, œufs blanchâtres dans les interstices : ces éléments confirment souvent la présence, même sans insecte visible.",
        ],
      },
    ],
    encadre:
      "Évitez de déplacer matelas et textiles dans d'autres pièces : c'est le principal facteur de propagation dans un logement.",
    relatedServices: ["traitement-punaises-de-lit"],
  },
  {
    slug: "pourquoi-les-cafards-reviennent",
    title: "Pourquoi les cafards reviennent-ils après un traitement ?",
    description:
      "Œufs, foyers voisins, préparation insuffisante : les causes les plus fréquentes d'un retour des cafards après une intervention.",
    category: "Cafards",
    date: "2026-03-15",
    excerpt: "Un retour n'est pas forcément un échec : il s'explique souvent par le cycle de vie.",
    intro:
      "Voir réapparaître des cafards après un traitement est fréquent. Plusieurs explications simples permettent de comprendre et d'ajuster la démarche.",
    sections: [
      {
        h2: "Le cycle de reproduction",
        paragraphs: [
          "Les œufs sont protégés et éclosent après le passage. Une nouvelle génération peut donc apparaître quelques semaines plus tard, d'où l'intérêt d'un contrôle.",
        ],
      },
      {
        h2: "Les foyers voisins",
        paragraphs: [
          "Dans un immeuble, un logement voisin non traité entretient la population. Le traitement doit alors être élargi aux zones de circulation.",
        ],
      },
      {
        h2: "La préparation du local",
        paragraphs: [
          "Sans dégagement des zones à traiter ni nettoyage préalable, l'action du traitement est réduite sur les surfaces concernées.",
        ],
      },
    ],
    encadre:
      "Si la situation persiste, un nouveau diagnostic permet de vérifier l'origine réelle du foyer.",
    relatedServices: ["traitement-cafards", "inspection-diagnostic"],
  },
  {
    slug: "prevenir-infestation-restaurant",
    title: "Comment prévenir une infestation dans un restaurant ?",
    description:
      "Hygiène, réception des marchandises, points de contrôle : les mesures de prévention utiles dans un restaurant ou un café.",
    category: "Restaurants et hôtels",
    date: "2026-03-28",
    excerpt: "La prévention en restauration repose sur des habitudes simples mais régulières.",
    intro:
      "En restauration, la prévention coûte toujours moins cher qu'un traitement d'urgence en pleine activité. Elle repose sur des routines partagées par toute l'équipe.",
    sections: [
      {
        h2: "Les zones à surveiller",
        paragraphs: ["Certaines zones concentrent les risques :"],
        list: [
          "Cuisine : arrière des équipements, plonges, évacuations",
          "Réserves : stockage au sol et cartons de livraison",
          "Local poubelles et zone de livraison",
          "Vestiaires et locaux techniques",
        ],
      },
      {
        h2: "Les routines à mettre en place",
        paragraphs: [
          "Nettoyage quotidien approfondi, contrôle des livraisons, fermeture des accès et relevé écrit des observations forment la base d'un plan de prévention réaliste.",
        ],
      },
    ],
    encadre:
      "Un contrat périodique permet de planifier les contrôles et de conserver un historique des interventions.",
    relatedServices: ["traitement-preventif", "desinsectisation", "desinfection"],
  },
  {
    slug: "signes-infestation-termites",
    title: "Quels sont les signes d'une infestation de termites ?",
    description:
      "Bois creux, cordonnets de terre, boiseries fragilisées : comment repérer une infestation de termites avant les dégâts importants.",
    category: "Prévention",
    date: "2026-04-08",
    excerpt: "Les termites travaillent à l'abri du regard. Quelques indices permettent d'alerter.",
    intro:
      "Les termites progressent lentement mais sans signe évident. Les repérer tôt évite des réparations structurelles lourdes.",
    sections: [
      {
        h2: "Les indices les plus courants",
        paragraphs: ["Lors d'un contrôle, plusieurs éléments doivent alerter :"],
        list: [
          "Bois qui sonne creux au toucher",
          "Cordonnets de terre le long des murs",
          "Plinthes ou huisseries fragilisées",
          "Petits orifices et sciure fine",
        ],
      },
      {
        h2: "Les zones à risque",
        paragraphs: [
          "Les zones humides, les bois en contact avec le sol et les bâtiments anciens sont les plus exposés.",
        ],
      },
    ],
    encadre:
      "Un diagnostic est recommandé avant tout traitement afin de délimiter précisément les zones concernées.",
    relatedServices: ["traitement-termites", "inspection-diagnostic"],
  },
  {
    slug: "proteger-immeuble-contre-nuisibles",
    title: "Comment protéger un immeuble contre les nuisibles ?",
    description:
      "Parties communes, gaines techniques, local poubelles : les points clés pour protéger une résidence et coordonner les interventions.",
    category: "Professionnels",
    date: "2026-04-20",
    excerpt: "Dans une résidence, la coordination compte autant que le traitement lui-même.",
    intro:
      "Un immeuble fonctionne comme un ensemble : traiter un seul appartement suffit rarement. La prévention passe par les parties communes.",
    sections: [
      {
        h2: "Les points sensibles d'une résidence",
        paragraphs: ["Le contrôle porte en priorité sur :"],
        list: [
          "Local poubelles et vide-ordures",
          "Sous-sols, parkings et locaux techniques",
          "Gaines et colonnes techniques",
          "Accès extérieurs et espaces verts",
        ],
      },
      {
        h2: "Le rôle du syndic",
        paragraphs: [
          "Le syndic centralise les signalements, autorise les interventions en parties communes et assure la communication avec les résidents.",
        ],
      },
    ],
    encadre:
      "Un plan de prévention annuel évite les interventions d'urgence répétées dans les mêmes bâtiments.",
    relatedServices: ["traitement-preventif", "deratisation"],
  },
  {
    slug: "quand-appeler-entreprise-deratisation-rabat",
    title: "Quand faire appel à une entreprise de dératisation à Rabat ?",
    description:
      "Les situations qui justifient de contacter une entreprise de dératisation à Rabat et les informations à préparer avant l'appel.",
    category: "Conseils locaux",
    date: "2026-05-05",
    excerpt: "Certains signaux ne demandent pas d'attendre : voici lesquels.",
    intro:
      "À Rabat, entre immeubles mitoyens, maisons anciennes et commerces de quartier, les situations varient. Quelques repères aident à décider du bon moment pour faire appel à un professionnel.",
    sections: [
      {
        h2: "Les situations à ne pas laisser durer",
        paragraphs: ["Il est préférable de contacter une entreprise lorsque :"],
        list: [
          "Les bruits nocturnes se répètent plusieurs nuits",
          "Des déjections apparaissent dans une réserve ou une cuisine",
          "Des câbles ou emballages sont rongés",
          "Le problème réapparaît après un traitement",
        ],
      },
      {
        h2: "Ce qu'il faut préparer",
        paragraphs: [
          "Indiquez le quartier, le type de local, la surface approximative et les endroits concernés. Une photo envoyée sur WhatsApp accélère l'orientation.",
        ],
      },
    ],
    encadre: "À Rabat, notre équipe est joignable au 0680015903 ou sur WhatsApp.",
    relatedServices: ["deratisation"],
  },
  {
    slug: "choisir-service-desinsectisation-casablanca",
    city: "casablanca",
    title: "Comment choisir un service de désinsectisation à Casablanca ?",
    description:
      "Les critères utiles pour choisir un prestataire de désinsectisation à Casablanca : diagnostic, transparence, suivi et prévention.",
    category: "Conseils locaux",
    date: "2026-05-19",
    excerpt: "Un bon prestataire commence par identifier le nuisible, pas par vendre un passage.",
    intro:
      "À Casablanca, l'offre est large. Quelques critères simples permettent de distinguer une intervention sérieuse d'un traitement approximatif.",
    sections: [
      {
        h2: "Les critères à vérifier",
        paragraphs: ["Avant de choisir, examinez :"],
        list: [
          "La présence d'un diagnostic avant traitement",
          "La clarté du devis et du périmètre traité",
          "Les consignes de sécurité et de réintégration",
          "La proposition d'un contrôle ou d'un suivi",
        ],
      },
      {
        h2: "Les signaux à éviter",
        paragraphs: [
          "Méfiez-vous des promesses d'élimination définitive ou des interventions proposées sans aucune question sur le local et le nuisible observé.",
        ],
      },
    ],
    encadre: "À Casablanca, notre équipe est joignable au 0607347328 ou sur WhatsApp.",
    relatedServices: ["desinsectisation", "traitement-cafards"],
  },
  {
    slug: "preparer-intervention-antinuisibles",
    title: "Que faut-il préparer avant une intervention antinuisibles ?",
    description:
      "Préparation du local, accès, sécurité, animaux : ce qu'il faut prévoir avant une intervention de dératisation ou de désinsectisation.",
    category: "Prévention",
    date: "2026-06-02",
    excerpt: "Une bonne préparation améliore nettement le résultat de l'intervention.",
    intro:
      "La préparation demandée avant une intervention n'est pas une formalité : elle conditionne l'accès aux zones à traiter et la sécurité des occupants.",
    sections: [
      {
        h2: "Avant l'arrivée du technicien",
        paragraphs: ["Selon le traitement prévu, il peut vous être demandé de :"],
        list: [
          "Dégager les plinthes et l'arrière des meubles concernés",
          "Ranger les denrées alimentaires",
          "Préparer l'accès aux zones techniques",
          "Prévoir la sortie temporaire des animaux domestiques",
        ],
      },
      {
        h2: "Après l'intervention",
        paragraphs: [
          "Respectez les délais de réintégration et les consignes de nettoyage indiqués : ils font partie du traitement.",
        ],
      },
    ],
    encadre:
      "Les consignes précises vous sont communiquées avant chaque intervention, selon la méthode retenue.",
    relatedServices: ["inspection-diagnostic", "desinsectisation"],
  },
];

export const isPostPublished = (post: BlogPost) => !post.city || isCityLaunched(post.city);

export const publishedPosts = posts.filter(isPostPublished);

export const postBySlug = (slug: string) => publishedPosts.find((p) => p.slug === slug);
