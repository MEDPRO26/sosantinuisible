export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  group: "principal" | "specialise" | "complementaire";
  localized: boolean;
  keyword: string;
  intro: string;
  signs: string[];
  clients: string[];
  prevention: string[];
  faq: Faq[];
};

export const services: Service[] = [
  {
    slug: "deratisation",
    name: "Dératisation",
    short: "Traitement et prévention des infestations de rats, souris et rongeurs.",
    group: "principal",
    localized: true,
    keyword: "dératisation",
    intro:
      "La dératisation consiste à identifier la présence de rongeurs, comprendre leurs points d'entrée et leurs trajets, puis mettre en place un traitement adapté au bâtiment concerné. L'objectif n'est pas seulement de traiter, mais aussi de limiter les risques de récidive.",
    signs: [
      "Bruits de grattement dans les faux plafonds, les cloisons ou les combles",
      "Déjections le long des murs, derrière les meubles ou dans les réserves",
      "Emballages, sacs ou câbles rongés",
      "Traces de passage et marques grasses au sol",
      "Odeur persistante dans une réserve ou un local technique",
    ],
    clients: [
      "Maisons et appartements",
      "Restaurants et cafés",
      "Hôtels",
      "Commerces",
      "Bureaux",
      "Syndics et résidences",
      "Entrepôts et locaux industriels",
    ],
    prevention: [
      "Fermer les points d'entrée visibles : bas de portes, gaines, ventilations",
      "Stocker les denrées dans des contenants fermés",
      "Sortir les déchets régulièrement et refermer les conteneurs",
      "Éviter l'accumulation de cartons et d'encombrants",
    ],
    faq: [
      {
        q: "Comment savoir s'il s'agit de rats ou de souris ?",
        a: "La taille des déjections, l'emplacement des passages et le type de dégâts donnent des indications. Une photo envoyée sur WhatsApp permet souvent une première orientation, confirmée ensuite lors de l'inspection.",
      },
      {
        q: "Faut-il quitter le logement pendant l'intervention ?",
        a: "Cela dépend de la méthode retenue et de la configuration du local. Les consignes précises vous sont communiquées avant l'intervention.",
      },
      {
        q: "Combien coûte une dératisation ?",
        a: "Le tarif dépend de la surface, du type de local et du niveau d'infestation. Un devis est établi sur demande, après description ou inspection.",
      },
    ],
  },
  {
    slug: "desinsectisation",
    name: "Désinsectisation",
    short: "Traitement des cafards, punaises de lit, fourmis, moustiques et autres insectes.",
    group: "principal",
    localized: true,
    keyword: "désinsectisation",
    intro:
      "La désinsectisation regroupe les traitements destinés aux insectes rampants et volants. Chaque espèce ayant un comportement différent, l'identification précise du nuisible conditionne la méthode et le calendrier d'intervention.",
    signs: [
      "Insectes visibles la nuit ou au moment d'allumer la lumière",
      "Traces, mues ou petits points noirs dans les zones humides",
      "Piqûres au réveil ou démangeaisons inexpliquées",
      "Présence répétée dans une même pièce ou près d'un point d'eau",
    ],
    clients: [
      "Maisons et appartements",
      "Restaurants et cafés",
      "Hôtels et maisons d'hôtes",
      "Commerces alimentaires",
      "Bureaux",
      "Syndics et résidences",
      "Entrepôts",
    ],
    prevention: [
      "Réparer les fuites et limiter l'humidité",
      "Nettoyer régulièrement derrière et sous les équipements",
      "Contrôler les colis, meubles et bagages entrants",
      "Installer des protections aux ouvertures lorsque c'est possible",
    ],
    faq: [
      {
        q: "Un seul passage suffit-il ?",
        a: "Selon l'espèce et le niveau d'infestation, un second passage peut être recommandé pour traiter les nouvelles éclosions.",
      },
      {
        q: "Faut-il préparer le local avant l'intervention ?",
        a: "Oui, une préparation simple est généralement demandée : dégagement des plinthes, rangement des denrées, accès aux zones concernées.",
      },
      {
        q: "Le traitement est-il compatible avec la présence d'enfants ?",
        a: "Les consignes de sécurité et les délais de réintégration sont communiqués avant chaque intervention et doivent être respectés.",
      },
    ],
  },
  {
    slug: "desinfection",
    name: "Désinfection",
    short: "Désinfection de logements, restaurants, hôtels, bureaux et locaux professionnels.",
    group: "principal",
    localized: true,
    keyword: "désinfection",
    intro:
      "La désinfection vise à réduire la charge microbienne des surfaces et des zones de contact dans un local. Elle est souvent demandée après une infestation, lors d'un changement d'occupant ou dans le cadre d'un plan d'hygiène professionnel.",
    signs: [
      "Local resté inoccupé pendant une longue période",
      "Suite d'une infestation de rongeurs ou d'insectes",
      "Changement de locataire, de propriétaire ou d'exploitant",
      "Besoin périodique dans un établissement recevant du public",
    ],
    clients: [
      "Maisons et appartements",
      "Restaurants et cuisines professionnelles",
      "Hôtels",
      "Commerces",
      "Bureaux et espaces partagés",
      "Résidences",
    ],
    prevention: [
      "Établir un plan de nettoyage écrit et régulier",
      "Aérer les locaux quotidiennement",
      "Nettoyer les points de contact fréquents",
      "Prévoir une désinfection périodique dans les locaux professionnels",
    ],
    faq: [
      {
        q: "La désinfection remplace-t-elle le nettoyage ?",
        a: "Non. Le nettoyage précède la désinfection : sans surface propre, l'action du traitement est réduite.",
      },
      {
        q: "Combien de temps faut-il attendre avant de réoccuper le local ?",
        a: "Le délai dépend du produit utilisé et de la ventilation ; il vous est indiqué avant l'intervention.",
      },
    ],
  },
  {
    slug: "traitement-cafards",
    name: "Traitement des cafards et blattes",
    short: "Traitement ciblé des blattes germaniques et orientales dans les cuisines et locaux.",
    group: "specialise",
    localized: true,
    keyword: "traitement cafards",
    intro:
      "Les cafards se développent près des sources de chaleur, d'eau et de nourriture. Un traitement efficace suppose de localiser les foyers, de traiter les zones abritées et de tenir compte du cycle de reproduction.",
    signs: [
      "Cafards visibles la nuit dans la cuisine ou la salle de bain",
      "Petits points noirs sur les murs et derrière les meubles",
      "Odeur caractéristique dans les placards",
      "Présence près du réfrigérateur, du four ou des canalisations",
    ],
    clients: [
      "Cuisines de maisons et appartements",
      "Restaurants, cafés et snacks",
      "Hôtels",
      "Commerces alimentaires",
      "Immeubles et résidences",
    ],
    prevention: [
      "Éliminer les résidus alimentaires chaque soir",
      "Réduire l'humidité sous les éviers",
      "Colmater les fissures et le passage des canalisations",
      "Coordonner le traitement entre appartements voisins",
    ],
    faq: [
      {
        q: "Pourquoi les cafards reviennent-ils après un traitement ?",
        a: "Souvent parce que le foyer principal se trouve ailleurs dans l'immeuble, ou parce que les œufs éclosent après le passage. Un suivi permet de traiter les nouvelles générations.",
      },
      {
        q: "Faut-il traiter tout l'immeuble ?",
        a: "Dans un immeuble, un traitement coordonné entre les logements concernés donne de meilleurs résultats qu'un traitement isolé.",
      },
    ],
  },
  {
    slug: "traitement-punaises-de-lit",
    name: "Traitement des punaises de lit",
    short: "Détection et traitement des punaises de lit dans les logements et hôtels.",
    group: "specialise",
    localized: true,
    keyword: "traitement punaises de lit",
    intro:
      "Les punaises de lit se logent dans les coutures de matelas, les sommiers, les têtes de lit et les fissures proches du couchage. Leur traitement demande de la méthode, une préparation du logement et un contrôle après intervention.",
    signs: [
      "Piqûres alignées sur les bras, les jambes ou le dos",
      "Petites taches sombres sur les draps et le matelas",
      "Mues et œufs dans les coutures du couchage",
      "Apparition après un voyage ou l'arrivée d'un meuble d'occasion",
    ],
    clients: [
      "Appartements et maisons",
      "Hôtels et maisons d'hôtes",
      "Résidences et locations meublées",
      "Foyers et hébergements collectifs",
    ],
    prevention: [
      "Inspecter les bagages au retour d'un voyage",
      "Laver le linge suspect à haute température",
      "Éviter de récupérer des matelas ou meubles usagés",
      "Contrôler régulièrement les coutures du matelas",
    ],
    faq: [
      {
        q: "Faut-il jeter le matelas ?",
        a: "Pas systématiquement. La décision dépend de l'état du matelas et du niveau d'infestation ; elle est évaluée lors de l'inspection.",
      },
      {
        q: "Combien de passages sont nécessaires ?",
        a: "Un contrôle après le premier passage est fréquent, afin de vérifier l'absence de nouvelles éclosions.",
      },
      {
        q: "Comment préparer le logement ?",
        a: "Un protocole de préparation vous est transmis avant l'intervention : linge, rangement, accès au couchage.",
      },
    ],
  },
  {
    slug: "traitement-rats-souris",
    name: "Traitement des rats et souris",
    short: "Identification des passages, traitement et fermeture des points d'entrée.",
    group: "specialise",
    localized: true,
    keyword: "traitement rats et souris",
    intro:
      "Le traitement des rats et des souris associe l'inspection du bâtiment, la mise en place de dispositifs adaptés et des recommandations de fermeture des accès, afin d'agir sur la cause et pas seulement sur la présence visible.",
    signs: [
      "Bruits nocturnes dans les cloisons ou les faux plafonds",
      "Déjections dans les placards, réserves ou locaux techniques",
      "Câbles, plinthes ou emballages rongés",
      "Passages visibles derrière les équipements",
    ],
    clients: [
      "Maisons, villas et appartements",
      "Restaurants et cafés",
      "Commerces et supérettes",
      "Bureaux",
      "Entrepôts et locaux industriels",
    ],
    prevention: [
      "Boucher les ouvertures supérieures à 1 cm",
      "Installer des bas de portes adaptés",
      "Surveiller les locaux poubelles",
      "Limiter les stockages au sol",
    ],
    faq: [
      {
        q: "Les dispositifs sont-ils sécurisés ?",
        a: "Les dispositifs utilisés sont choisis en fonction du lieu et de la présence éventuelle d'enfants ou d'animaux. Les consignes sont expliquées lors de la pose.",
      },
      {
        q: "Combien de temps dure une intervention ?",
        a: "La durée dépend de la surface et de la configuration du bâtiment ; elle est précisée dans le devis.",
      },
    ],
  },
  {
    slug: "traitement-moustiques",
    name: "Traitement des moustiques",
    short: "Réduction des gîtes larvaires et traitement des zones de repos.",
    group: "specialise",
    localized: true,
    keyword: "traitement moustiques",
    intro:
      "La lutte contre les moustiques repose d'abord sur l'identification des points d'eau stagnante et des zones de repos, puis sur un traitement adapté aux extérieurs et aux abords du bâtiment.",
    signs: [
      "Présence importante en fin de journée",
      "Points d'eau stagnante à proximité",
      "Végétation dense autour du bâtiment",
      "Piqûres répétées en intérieur",
    ],
    clients: [
      "Villas et maisons avec jardin",
      "Résidences avec espaces verts",
      "Hôtels et terrasses",
      "Cafés et restaurants avec extérieur",
    ],
    prevention: [
      "Supprimer les eaux stagnantes (soucoupes, seaux, gouttières)",
      "Entretenir les bassins et regards",
      "Installer des moustiquaires aux ouvertures",
      "Tailler la végétation dense proche des façades",
    ],
    faq: [
      {
        q: "Le traitement est-il durable ?",
        a: "Son effet dépend des conditions météorologiques et de la suppression des gîtes larvaires autour du bâtiment.",
      },
      {
        q: "Peut-on traiter une terrasse de restaurant ?",
        a: "Oui, avec un calendrier d'intervention adapté aux horaires de service.",
      },
    ],
  },
  {
    slug: "traitement-fourmis",
    name: "Traitement des fourmis",
    short: "Traitement des colonies et des trajets de fourmis en intérieur comme en extérieur.",
    group: "specialise",
    localized: true,
    keyword: "traitement fourmis",
    intro:
      "Traiter les fourmis suppose de suivre les trajets jusqu'à la colonie plutôt que de traiter uniquement les individus visibles. Le choix de la méthode dépend de l'espèce et de l'emplacement du nid.",
    signs: [
      "Files de fourmis le long des plinthes ou des joints",
      "Présence dans les placards alimentaires",
      "Petits amas de terre près des seuils",
      "Retour rapide après un nettoyage",
    ],
    clients: [
      "Maisons et appartements",
      "Restaurants et cafés",
      "Commerces",
      "Bureaux",
      "Résidences",
    ],
    prevention: [
      "Nettoyer immédiatement les traces sucrées",
      "Conserver les aliments dans des boîtes fermées",
      "Colmater les fissures des seuils et des joints",
      "Éloigner les déchets organiques des entrées",
    ],
    faq: [
      {
        q: "Pourquoi les fourmis reviennent-elles ?",
        a: "Parce que la colonie n'a pas été atteinte. Le traitement vise le nid et pas uniquement les fourmis visibles.",
      },
    ],
  },
  {
    slug: "traitement-termites",
    name: "Traitement des termites",
    short: "Diagnostic des zones touchées et traitement du bois et des structures.",
    group: "specialise",
    localized: true,
    keyword: "traitement termites",
    intro:
      "Les termites s'attaquent aux éléments en bois et peuvent progresser sans signe visible pendant longtemps. Un diagnostic est nécessaire avant tout traitement, afin de délimiter les zones concernées.",
    signs: [
      "Bois qui sonne creux",
      "Galeries ou cordonnets de terre le long des murs",
      "Boiseries, plinthes ou huisseries fragilisées",
      "Petits orifices ou sciure fine",
    ],
    clients: [
      "Maisons anciennes et villas",
      "Immeubles et résidences",
      "Hôtels et riads",
      "Locaux commerciaux",
    ],
    prevention: [
      "Éviter le contact direct du bois avec le sol humide",
      "Traiter les infiltrations et remontées d'humidité",
      "Contrôler périodiquement les boiseries",
      "Faire vérifier les zones sensibles avant travaux",
    ],
    faq: [
      {
        q: "Un diagnostic est-il obligatoire avant traitement ?",
        a: "Il est fortement recommandé : il détermine l'étendue des zones touchées et la méthode adaptée.",
      },
    ],
  },
  {
    slug: "depigeonnisation",
    name: "Dépigeonnisation",
    short: "Protection des façades, terrasses et toitures contre les pigeons.",
    group: "specialise",
    localized: true,
    keyword: "dépigeonnisation",
    intro:
      "La dépigeonnisation repose sur des dispositifs d'éloignement et de protection des zones de repos et de nidification : rebords, corniches, terrasses techniques et toitures.",
    signs: [
      "Fientes accumulées sur les rebords et terrasses",
      "Nids sur les corniches ou climatiseurs",
      "Nuisances sonores matinales",
      "Dégradation des façades et des gouttières",
    ],
    clients: [
      "Immeubles et résidences",
      "Hôtels",
      "Bureaux et commerces",
      "Bâtiments industriels",
    ],
    prevention: [
      "Ne pas nourrir les pigeons aux abords du bâtiment",
      "Fermer les accès aux combles et gaines techniques",
      "Nettoyer et protéger les zones de repos",
      "Contrôler les dispositifs après les intempéries",
    ],
    faq: [
      {
        q: "Les dispositifs abîment-ils la façade ?",
        a: "Les systèmes sont choisis en fonction du support afin de limiter l'impact visuel et structurel.",
      },
    ],
  },
  {
    slug: "dereptilisation",
    name: "Déreptilisation",
    short: "Éloignement des reptiles et sécurisation des accès.",
    group: "complementaire",
    localized: false,
    keyword: "déreptilisation",
    intro:
      "La déreptilisation vise à éloigner les reptiles présents autour d'un bâtiment et à réduire les conditions qui les attirent : abris, végétation dense, présence d'insectes ou de rongeurs.",
    signs: [
      "Observations répétées autour du bâtiment",
      "Présence de rongeurs ou d'insectes en nombre",
      "Zones d'abri : gravats, végétation dense, murets",
    ],
    clients: ["Villas et maisons avec jardin", "Résidences", "Sites industriels", "Entrepôts"],
    prevention: [
      "Dégager les abris et gravats",
      "Entretenir la végétation",
      "Traiter en amont les rongeurs et insectes",
      "Fermer les accès bas des bâtiments",
    ],
    faq: [
      {
        q: "Intervenez-vous en urgence pour un reptile dans un local ?",
        a: "Contactez notre équipe par téléphone ou WhatsApp en précisant la ville et le type de local ; l'intervention est organisée selon les disponibilités.",
      },
    ],
  },
  {
    slug: "inspection-diagnostic",
    name: "Inspection et diagnostic",
    short: "Visite technique pour identifier le nuisible, les causes et les points d'entrée.",
    group: "complementaire",
    localized: false,
    keyword: "inspection nuisibles",
    intro:
      "L'inspection permet d'identifier l'espèce concernée, de localiser les foyers et les points d'entrée, puis de proposer un plan d'intervention proportionné au bâtiment et à l'activité.",
    signs: [
      "Doute sur l'origine du problème",
      "Retour d'une infestation après traitement",
      "Ouverture ou reprise d'un local professionnel",
      "Demande d'un syndic ou d'un exploitant",
    ],
    clients: [
      "Particuliers",
      "Restaurants et hôtels",
      "Commerces et bureaux",
      "Syndics et résidences",
      "Sites industriels",
    ],
    prevention: [
      "Documenter les observations (photos, dates, emplacements)",
      "Conserver l'historique des interventions",
      "Planifier des contrôles périodiques",
    ],
    faq: [
      {
        q: "L'inspection débouche-t-elle sur un devis ?",
        a: "Oui, elle permet d'établir une proposition adaptée à la situation constatée.",
      },
    ],
  },
  {
    slug: "traitement-preventif",
    name: "Traitement préventif",
    short: "Programme de prévention et contrats périodiques pour limiter les récidives.",
    group: "complementaire",
    localized: false,
    keyword: "traitement préventif nuisibles",
    intro:
      "Le traitement préventif s'adresse aux locaux exposés : cuisines, réserves, immeubles, entrepôts. Il combine contrôles périodiques, dispositifs de surveillance et recommandations d'hygiène.",
    signs: [
      "Activité alimentaire ou stockage important",
      "Historique d'infestations",
      "Bâtiment ancien ou mitoyen",
      "Exigences internes de l'établissement",
    ],
    clients: [
      "Restaurants, cafés et hôtels",
      "Commerces alimentaires",
      "Syndics et résidences",
      "Entrepôts et sites industriels",
    ],
    prevention: [
      "Planifier des visites régulières",
      "Suivre un plan de lutte documenté",
      "Former le personnel aux bons réflexes",
      "Contrôler les livraisons et les zones de stockage",
    ],
    faq: [
      {
        q: "À quelle fréquence planifier les visites ?",
        a: "La fréquence dépend de l'activité, de la surface et de l'historique du site ; elle est définie avec vous.",
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const localizedServices = services.filter((s) => s.localized);

export const mainServices = services.filter((s) => s.group === "principal");

export const pests = [
  { name: "Rats et souris", slug: "traitement-rats-souris", emoji: "🐀" },
  { name: "Cafards et blattes", slug: "traitement-cafards", emoji: "🪳" },
  { name: "Punaises de lit", slug: "traitement-punaises-de-lit", emoji: "🛏️" },
  { name: "Fourmis", slug: "traitement-fourmis", emoji: "🐜" },
  { name: "Moustiques", slug: "traitement-moustiques", emoji: "🦟" },
  { name: "Termites", slug: "traitement-termites", emoji: "🪵" },
  { name: "Pigeons", slug: "depigeonnisation", emoji: "🕊️" },
  { name: "Autres nuisibles", slug: "inspection-diagnostic", emoji: "🔎" },
];
