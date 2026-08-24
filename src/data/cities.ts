import type { Faq } from "./services";
import { cityInfo, isCityLaunched, type CityInfo, type LaunchedCitySlug } from "./site";

export type CityServiceContent = {
  h1: string;
  title: string;
  description: string;
  intro: string;
  contexte: string[];
  faq: Faq[];
  /** Ordre d'affichage des sections, différent selon la ville. */
  order?: Array<"probleme" | "methode" | "clients" | "zones" | "prevention">;
};

export type CityContent = {
  info: CityInfo;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  contexteLocal: { title: string; text: string }[];
  publics: string[];
  quartiersList: { name: string; note: string }[];
  faq: Faq[];
  services: Record<string, CityServiceContent>;
};

const rabatOrder: CityServiceContent["order"] = [
  "probleme",
  "methode",
  "clients",
  "zones",
  "prevention",
];
const casaOrder: CityServiceContent["order"] = [
  "probleme",
  "clients",
  "methode",
  "prevention",
  "zones",
];

const cityDraft: Record<"rabat" | "casablanca", CityContent> = {
  rabat: {
    info: cityInfo.rabat,
    title: "SOS Antinuisibles Rabat | Dératisation et désinsectisation",
    description:
      "Entreprise de lutte contre les nuisibles à Rabat : dératisation, désinsectisation et désinfection pour particuliers, commerces, hôtels et syndics. Devis sur demande.",
    h1: "SOS Antinuisibles Dératisation, désinsectisation et désinfection à Rabat",
    intro: [
      "SOS Antinuisibles Rabat intervient auprès des particuliers et des professionnels de la capitale pour identifier un nuisible, proposer un traitement adapté et mettre en place des mesures de prévention.",
      "Rabat mêle quartiers administratifs, immeubles récents, maisons anciennes de la médina et résidences avec espaces verts. Chaque configuration de bâtiment impose une approche différente : les points d'entrée d'une villa avec jardin ne ressemblent pas à ceux d'un appartement mitoyen ou d'une cuisine de restaurant.",
      "Vous pouvez décrire votre situation par téléphone ou envoyer une photo du nuisible sur WhatsApp : notre équipe vous oriente vers le service correspondant et organise l'intervention.",
    ],
    contexteLocal: [
      {
        title: "Immeubles et résidences",
        text: "Dans les immeubles collectifs, un problème constaté dans un appartement concerne souvent les logements voisins, les gaines techniques et les locaux poubelles. Un traitement coordonné avec le syndic donne de meilleurs résultats.",
      },
      {
        title: "Maisons anciennes et médina",
        text: "Les bâtis anciens présentent davantage de fissures, de boiseries et de passages non visibles. L'inspection porte autant sur la structure que sur les zones où le nuisible est aperçu.",
      },
      {
        title: "Administrations, bureaux et commerces",
        text: "Les locaux tertiaires et les commerces demandent des interventions planifiées en dehors des heures d'activité, avec des consignes claires pour la réouverture.",
      },
      {
        title: "Résidences avec jardins et zones vertes",
        text: "La proximité d'espaces verts et de points d'eau favorise moustiques, fourmis et rongeurs. Le traitement s'accompagne de recommandations sur les abords du bâtiment.",
      },
    ],
    publics: [
      "Particuliers : maisons, appartements et villas",
      "Syndics et résidences",
      "Restaurants, cafés et hôtels",
      "Commerces et bureaux",
      "Établissements professionnels et entrepôts",
    ],
    quartiersList: [
      { name: "Agdal", note: "Zone prioritaire" },
      { name: "Hay Riad", note: "Quartier résidentiel" },
      { name: "Souissi", note: "Villas et résidences" },
      { name: "Madinat Al Irfane", note: "Secteur universitaire" },
      { name: "Hassan", note: "Secteur historique" },
      { name: "Prestigia", note: "Résidences" },
    ],
    faq: [
      {
        q: "Quels types de nuisibles traitez-vous à Rabat ?",
        a: "Rats, souris, cafards, punaises de lit, fourmis, moustiques, termites et pigeons, ainsi que d'autres situations après identification sur place.",
      },
      {
        q: "Les produits utilisés sont-ils dangereux pour les enfants ?",
        a: "Les produits utilisés sont homologués et appliqués par des techniciens formés, avec des consignes précises avant et après intervention.",
      },
      {
        q: "Intervenez-vous partout à Rabat ?",
        a: "Nos interventions couvrent Rabat et ses environs, notamment Agdal, Hay Riad, Souissi, Madinat Al Irfane, Hassan et Prestigia.",
      },
      {
        q: "Proposez-vous des contrats périodiques pour les entreprises ?",
        a: "Oui, avec une fréquence définie selon l'activité, la surface et l'historique du site.",
      },
      {
        q: "Comment obtenir un devis à Rabat ?",
        a: "Décrivez votre situation via le formulaire de devis, par téléphone au 0680015903 ou sur WhatsApp avec une photo du nuisible.",
      },
      {
        q: "Travaillez-vous avec les syndics d'immeubles ?",
        a: "Oui. Pour une résidence, l'intervention est préparée avec le syndic afin de traiter les parties communes et les logements concernés de façon cohérente.",
      },
      {
        q: "Puis-je envoyer une photo avant l'intervention ?",
        a: "Oui, c'est même recommandé : une photo nette du nuisible ou des traces observées permet une première orientation avant l'inspection.",
      },
      {
        q: "Intervenez-vous dans les restaurants et hôtels de Rabat ?",
        a: "Oui, avec des interventions planifiées selon les horaires de service et un suivi possible sous forme de contrat périodique.",
      },
    ],
    services: {
      deratisation: {
        h1: "Service de dératisation à Rabat pour particuliers et professionnels",
        title: "Dératisation Rabat | SOS Antinuisibles",
        description:
          "Dératisation à Rabat : inspection, traitement des rats et souris, fermeture des points d'entrée et prévention. Devis sur demande, photo possible via WhatsApp.",
        intro:
          "À Rabat, les signalements de rongeurs concernent aussi bien les appartements des quartiers résidentiels que les réserves de commerces et les locaux techniques d'immeubles. Notre équipe commence par identifier les trajets et les accès avant de proposer un traitement proportionné au bâtiment.",
        contexte: [
          "Immeubles mitoyens : les gaines techniques et vide-ordures servent souvent de circulation entre étages.",
          "Maisons anciennes : les seuils, caves et jardins offrent de nombreux points d'entrée à contrôler.",
          "Commerces et réserves : le stockage au sol et les livraisons régulières facilitent l'installation des rongeurs.",
        ],
        faq: [
          {
            q: "Une dératisation dans un appartement à Rabat suffit-elle ?",
            a: "Si l'immeuble est concerné, un traitement limité à un seul logement montre vite ses limites. Nous recommandons d'associer le syndic lorsque les parties communes sont impliquées.",
          },
          {
            q: "Intervenez-vous dans les locaux commerciaux du centre de Rabat ?",
            a: "Oui, avec des créneaux adaptés à l'activité afin de limiter la gêne pour la clientèle.",
          },
          {
            q: "Quelles informations préparer avant l'appel ?",
            a: "Le quartier, le type de local, la surface approximative et les endroits où les traces ont été observées.",
          },
        ],
        order: rabatOrder,
      },
      desinsectisation: {
        h1: "Désinsectisation à Rabat : traitement des insectes rampants et volants",
        title: "Désinsectisation Rabat | SOS Antinuisibles",
        description:
          "Désinsectisation à Rabat : cafards, punaises de lit, fourmis, moustiques. Identification du nuisible, traitement adapté et conseils de prévention.",
        intro:
          "La désinsectisation à Rabat couvre des situations très différentes : une cuisine d'appartement, une salle de bain humide, une terrasse de café ou un hôtel recevant des voyageurs. L'identification précise de l'insecte détermine la méthode et le nombre de passages.",
        contexte: [
          "Logements collectifs : la circulation des insectes entre appartements impose un traitement cohérent.",
          "Établissements recevant du public : les interventions sont planifiées hors des heures de service.",
          "Zones proches d'espaces verts : la pression extérieure demande un traitement des abords.",
        ],
        faq: [
          {
            q: "Quel insecte est le plus signalé à Rabat ?",
            a: "Les demandes concernent surtout les cafards en cuisine et les punaises de lit dans les logements et hébergements. L'identification reste toutefois faite au cas par cas.",
          },
          {
            q: "Peut-on traiter uniquement une pièce ?",
            a: "C'est possible dans certains cas, mais l'inspection permet de vérifier si le foyer se limite réellement à cette pièce.",
          },
        ],
        order: rabatOrder,
      },
      desinfection: {
        h1: "Désinfection de locaux à Rabat",
        title: "Désinfection Rabat | SOS Antinuisibles",
        description:
          "Désinfection de logements, bureaux, commerces et cuisines professionnelles à Rabat. Intervention planifiée, consignes claires, devis sur demande.",
        intro:
          "À Rabat, la désinfection est fréquemment demandée après une infestation, lors d'un changement d'occupant ou dans le cadre d'un plan d'hygiène pour un local professionnel. Elle intervient après nettoyage, sur des surfaces préparées.",
        contexte: [
          "Locations et changements de locataire dans les quartiers résidentiels.",
          "Bureaux et espaces partagés du centre administratif.",
          "Cuisines professionnelles et espaces de préparation.",
        ],
        faq: [
          {
            q: "Peut-on désinfecter un bureau en dehors des heures de travail ?",
            a: "Oui, les créneaux sont convenus à l'avance afin de ne pas interrompre l'activité.",
          },
          {
            q: "La désinfection est-elle utile après une dératisation ?",
            a: "Elle est souvent recommandée sur les zones souillées, en complément du nettoyage.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-cafards": {
        h1: "Traitement des cafards à Rabat",
        title: "Traitement cafards Rabat | SOS Antinuisibles",
        description:
          "Traitement des cafards et blattes à Rabat : localisation des foyers, traitement ciblé des cuisines et sanitaires, suivi et prévention.",
        intro:
          "Les cafards signalés à Rabat se concentrent dans les cuisines, les salles de bain et les gaines techniques des immeubles. Le traitement vise les zones abritées où l'insecte se réfugie, et non uniquement les individus visibles.",
        contexte: [
          "Cuisines d'appartements : arrière des équipements, sous-éviers et plinthes.",
          "Snacks, cafés et restaurants : zones de cuisson, réserves et évacuations.",
          "Immeubles : circulation par les colonnes techniques entre logements.",
        ],
        faq: [
          {
            q: "Mes voisins doivent-ils traiter aussi ?",
            a: "Dans un immeuble, oui : un traitement coordonné évite la recolonisation par les logements voisins.",
          },
          {
            q: "Combien de temps avant de voir un résultat ?",
            a: "Une baisse d'activité est généralement constatée dans les jours qui suivent ; un contrôle permet de valider l'évolution.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-punaises-de-lit": {
        h1: "Traitement des punaises de lit à Rabat",
        title: "Traitement punaises de lit Rabat | SOS Antinuisibles",
        description:
          "Détection et traitement des punaises de lit à Rabat : logements, locations meublées et hébergements. Préparation, intervention et contrôle.",
        intro:
          "À Rabat, les punaises de lit concernent principalement les logements, les locations meublées et les hébergements accueillant des voyageurs. Le traitement suppose une préparation du logement et un contrôle après le premier passage.",
        contexte: [
          "Locations meublées et colocations : rotation fréquente des occupants.",
          "Hébergements touristiques : contrôle des chambres et des zones de couchage.",
          "Logements familiaux : traitement des chambres et des textiles associés.",
        ],
        faq: [
          {
            q: "Comment éviter la propagation dans l'immeuble ?",
            a: "En limitant les déplacements de matelas et de textiles non protégés, et en signalant rapidement la situation.",
          },
          {
            q: "Une location meublée peut-elle être traitée entre deux séjours ?",
            a: "Oui, l'intervention peut être planifiée entre deux occupations, en tenant compte des délais de réintégration.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-rats-souris": {
        h1: "Traitement des rats et souris à Rabat",
        title: "Traitement rats et souris Rabat | SOS Antinuisibles",
        description:
          "Traitement des rats et souris à Rabat : inspection du bâtiment, dispositifs adaptés, fermeture des accès et recommandations de prévention.",
        intro:
          "Les interventions contre les rats et souris à Rabat portent souvent sur des bâtiments mitoyens, des réserves de commerces et des locaux techniques. L'inspection identifie les accès avant la mise en place du traitement.",
        contexte: [
          "Locaux poubelles et vide-ordures des résidences.",
          "Réserves et arrière-boutiques de commerces de quartier.",
          "Jardins, garages et caves des maisons individuelles.",
        ],
        faq: [
          {
            q: "Faut-il fermer les accès avant ou après le traitement ?",
            a: "Les recommandations de fermeture sont données pendant l'intervention et mises en œuvre selon l'avancement du traitement.",
          },
          {
            q: "Intervenez-vous pour un local technique d'immeuble ?",
            a: "Oui, avec l'accord du syndic ou du gestionnaire du bâtiment.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-moustiques": {
        h1: "Traitement des moustiques à Rabat",
        title: "Traitement moustiques Rabat | SOS Antinuisibles",
        description:
          "Traitement des moustiques à Rabat : identification des gîtes larvaires, traitement des abords et conseils de prévention pour jardins et terrasses.",
        intro:
          "À Rabat, la présence de moustiques augmente autour des jardins, des bassins et des zones humides. L'intervention commence par le repérage des points d'eau et des zones de repos proches du bâtiment.",
        contexte: [
          "Villas et résidences avec jardins arrosés régulièrement.",
          "Terrasses de cafés et restaurants en soirée.",
          "Regards, gouttières et bassins mal entretenus.",
        ],
        faq: [
          {
            q: "Quelle période est la plus concernée ?",
            a: "Les demandes augmentent pendant les périodes chaudes, mais la présence dépend surtout des points d'eau autour du bâtiment.",
          },
          {
            q: "Faut-il traiter tout le jardin ?",
            a: "Le traitement cible les zones de repos et les gîtes identifiés plutôt que l'ensemble de la surface.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-fourmis": {
        h1: "Traitement des fourmis à Rabat",
        title: "Traitement fourmis Rabat | SOS Antinuisibles",
        description:
          "Traitement des fourmis à Rabat : repérage des trajets, action sur la colonie et conseils pour éviter le retour dans les cuisines et commerces.",
        intro:
          "Les fourmis signalées à Rabat suivent souvent des trajets réguliers depuis l'extérieur vers les cuisines et les réserves. Le traitement vise la colonie, en suivant ces trajets jusqu'au nid.",
        contexte: [
          "Rez-de-chaussée et maisons avec cour ou jardin.",
          "Boulangeries, pâtisseries et commerces alimentaires.",
          "Terrasses et joints de dallage.",
        ],
        faq: [
          {
            q: "Les produits ménagers suffisent-ils ?",
            a: "Ils suppriment les fourmis visibles et les traces, mais rarement la colonie à l'origine du passage.",
          },
        ],
        order: rabatOrder,
      },
      "traitement-termites": {
        h1: "Traitement des termites à Rabat",
        title: "Traitement termites Rabat | SOS Antinuisibles",
        description:
          "Diagnostic et traitement des termites à Rabat : maisons anciennes, boiseries, huisseries et structures en bois. Inspection préalable recommandée.",
        intro:
          "À Rabat, les demandes liées aux termites concernent surtout les bâtiments anciens et les éléments en bois exposés à l'humidité. Un diagnostic précis précède systématiquement toute proposition de traitement.",
        contexte: [
          "Maisons anciennes avec boiseries et planchers bois.",
          "Zones humides : sous-sols, murs enterrés, abords mal drainés.",
          "Rénovations : contrôle des éléments avant travaux.",
        ],
        faq: [
          {
            q: "Peut-on intervenir pendant des travaux de rénovation ?",
            a: "Oui, l'intervention est souvent plus simple lorsque les zones concernées sont accessibles.",
          },
        ],
        order: rabatOrder,
      },
      depigeonnisation: {
        h1: "Dépigeonnisation à Rabat",
        title: "Dépigeonnisation Rabat | SOS Antinuisibles",
        description:
          "Dépigeonnisation à Rabat : protection des façades, corniches, terrasses et toitures d'immeubles, hôtels et bureaux. Devis sur demande.",
        intro:
          "À Rabat, les pigeons s'installent sur les corniches, les terrasses techniques et les climatiseurs d'immeubles. L'intervention consiste à protéger ces zones et à limiter les possibilités de nidification.",
        contexte: [
          "Immeubles résidentiels avec balcons et corniches.",
          "Hôtels et bureaux : façades et terrasses visibles.",
          "Bâtiments avec équipements techniques en toiture.",
        ],
        faq: [
          {
            q: "Faut-il l'accord du syndic ?",
            a: "Pour les parties communes et les façades, oui : l'intervention est organisée avec le gestionnaire du bâtiment.",
          },
        ],
        order: rabatOrder,
      },
      "services-professionnels": {
        h1: "Services antinuisibles pour professionnels à Rabat",
        title: "Services antinuisibles professionnels Rabat | SOS Antinuisibles",
        description:
          "Solutions antinuisibles pour les professionnels à Rabat : inspection, traitements curatifs et préventifs, contrats périodiques et suivi documenté.",
        intro:
          "SOS Antinuisibles accompagne les entreprises, commerces, bureaux et syndics de Rabat avec des interventions planifiées et un suivi adapté à l'activité. L'objectif est de limiter les interruptions tout en agissant sur les causes.",
        contexte: [
          "Bureaux et administrations : interventions hors horaires d'activité.",
          "Commerces : traitement des réserves et zones de livraison.",
          "Syndics : coordination entre parties communes et logements.",
        ],
        faq: [
          {
            q: "Proposez-vous des contrats périodiques à Rabat ?",
            a: "Oui, avec une fréquence définie selon l'activité, la surface et l'historique du site.",
          },
          {
            q: "Recevons-nous un compte rendu après intervention ?",
            a: "Un compte rendu d'intervention peut être fourni, avec les constats et les recommandations.",
          },
        ],
        order: rabatOrder,
      },
      "restaurants-hotels": {
        h1: "Antinuisibles pour restaurants, cafés et hôtels à Rabat",
        title: "Antinuisibles restaurants et hôtels Rabat | SOS Antinuisibles",
        description:
          "Interventions antinuisibles pour restaurants, cafés et hôtels à Rabat : cuisines, réserves, chambres et espaces communs. Contrats périodiques possibles.",
        intro:
          "Les établissements de restauration et d'hébergement de Rabat demandent des interventions discrètes, planifiées et documentées. Cuisines, réserves, chambres et zones de livraison font l'objet de contrôles distincts.",
        contexte: [
          "Cuisines et plonges : humidité et chaleur permanentes.",
          "Réserves et zones de livraison : contrôle des entrées de marchandises.",
          "Chambres et espaces communs : vigilance sur les punaises de lit.",
        ],
        faq: [
          {
            q: "Intervenez-vous en dehors des heures de service ?",
            a: "Oui, les créneaux sont convenus pour éviter la présence de clientèle.",
          },
          {
            q: "Un suivi régulier est-il possible ?",
            a: "Oui, sous forme de contrat périodique avec visites planifiées.",
          },
        ],
        order: rabatOrder,
      },
    },
  },

  casablanca: {
    info: cityInfo.casablanca,
    title: "SOS Antinuisibles Casablanca | Traitement des nuisibles",
    description:
      "Entreprise de lutte contre les nuisibles à Casablanca : dératisation, désinsectisation, désinfection pour logements, commerces, restaurants et entreprises.",
    h1: "SOS Antinuisibles Entreprise de lutte contre les nuisibles à Casablanca",
    intro: [
      "SOS Antinuisibles Casablanca intervient auprès des particuliers, des commerces et des entreprises de la métropole économique du Maroc pour traiter et prévenir les problèmes de nuisibles.",
      "Casablanca concentre une forte densité d'immeubles, de commerces alimentaires, de restaurants, d'entrepôts et de sites industriels. Cette densité, associée à un climat humide, favorise la circulation des rongeurs et des insectes entre bâtiments voisins.",
      "Décrivez votre situation par téléphone ou envoyez une photo du nuisible sur WhatsApp : notre équipe identifie le besoin et organise l'intervention adaptée à votre local.",
    ],
    contexteLocal: [
      {
        title: "Densité urbaine et bâtiments mitoyens",
        text: "Dans les quartiers denses, un foyer non traité dans un bâtiment voisin peut entretenir le problème. L'inspection tient compte de cet environnement immédiat.",
      },
      {
        title: "Commerces alimentaires et restauration",
        text: "Snacks, cafés, restaurants et supérettes cumulent stockage, chaleur et déchets organiques. Les interventions y sont planifiées et suivies dans le temps.",
      },
      {
        title: "Entrepôts et sites industriels",
        text: "Les grandes surfaces de stockage demandent un plan de surveillance avec des points de contrôle définis et un suivi documenté.",
      },
      {
        title: "Humidité et proximité du littoral",
        text: "L'humidité ambiante favorise certains insectes et accélère la dégradation des points d'entrée. Les recommandations portent aussi sur ces aspects.",
      },
    ],
    publics: [
      "Particuliers : appartements, maisons et villas",
      "Commerces, supérettes et magasins",
      "Restaurants, snacks, cafés et hôtels",
      "Bureaux et entreprises",
      "Entrepôts, plateformes logistiques et sites industriels",
    ],
    quartiersList: [],
    faq: [
      {
        q: "Quels secteurs couvrez-vous à Casablanca ?",
        a: "Nos interventions couvrent Casablanca et sa périphérie. Le détail figure ici : [QUARTIERS DESSERVIS À CASABLANCA].",
      },
      {
        q: "Comment demander une intervention à Casablanca ?",
        a: "Par téléphone au 0607347328, sur WhatsApp avec une photo du nuisible, ou via le formulaire de devis en précisant le type de local.",
      },
      {
        q: "Accompagnez-vous les entreprises et les entrepôts ?",
        a: "Oui, avec des visites planifiées, des points de contrôle définis et un suivi adapté à l'activité du site.",
      },
      {
        q: "Peut-on planifier une intervention hors horaires d'ouverture ?",
        a: "Oui, notamment pour les commerces et la restauration, afin de limiter la gêne pour la clientèle.",
      },
      {
        q: "Traitez-vous les immeubles entiers ?",
        a: "Oui, en lien avec le syndic ou le gestionnaire, afin d'intervenir aussi sur les parties communes.",
      },
    ],
    services: {
      deratisation: {
        h1: "Dératisation à Casablanca pour logements, commerces et entreprises",
        title: "Dératisation Casablanca | SOS Antinuisibles",
        description:
          "Dératisation à Casablanca : inspection, traitement des rongeurs, fermeture des accès et prévention pour logements, commerces et entrepôts.",
        intro:
          "À Casablanca, la densité du bâti et l'activité commerciale continue facilitent la circulation des rongeurs entre immeubles, réserves et locaux techniques. L'intervention débute par le repérage des accès et des trajets avant tout traitement.",
        contexte: [
          "Commerces et supérettes : réserves, quais de livraison et stockages au sol.",
          "Immeubles denses : gaines techniques, sous-sols et parkings.",
          "Entrepôts : longues façades et multiples ouvertures à contrôler.",
        ],
        faq: [
          {
            q: "Une dératisation d'entrepôt se déroule-t-elle différemment ?",
            a: "Oui : elle repose sur un plan de points de contrôle, une cartographie du site et un suivi périodique.",
          },
          {
            q: "Intervenez-vous dans les parkings et sous-sols ?",
            a: "Oui, ces zones font souvent partie des points d'entrée à traiter dans les immeubles casablancais.",
          },
          {
            q: "Le traitement peut-il se faire hors heures d'ouverture ?",
            a: "Oui, cette organisation est fréquente pour les commerces et les établissements recevant du public.",
          },
        ],
        order: casaOrder,
      },
      desinsectisation: {
        h1: "Désinsectisation à Casablanca : cafards, punaises et insectes volants",
        title: "Désinsectisation Casablanca | SOS Antinuisibles",
        description:
          "Désinsectisation à Casablanca : identification de l'insecte, traitement adapté des logements, commerces et établissements, conseils de prévention.",
        intro:
          "À Casablanca, l'humidité et la densité des bâtiments entretiennent la présence d'insectes dans les cuisines, les sanitaires et les réserves. Le traitement démarre par une identification précise de l'espèce concernée.",
        contexte: [
          "Restauration rapide et snacks : forte activité et déchets organiques.",
          "Immeubles anciens : fissures et colonnes techniques.",
          "Bureaux et open spaces : cuisines partagées et zones de pause.",
        ],
        faq: [
          {
            q: "Faut-il fermer un commerce pendant le traitement ?",
            a: "Pas nécessairement : les créneaux et les délais de réintégration sont définis à l'avance selon la méthode retenue.",
          },
          {
            q: "Un second passage est-il systématique ?",
            a: "Non, il dépend de l'espèce, du niveau d'infestation et des constats faits lors du contrôle.",
          },
        ],
        order: casaOrder,
      },
      desinfection: {
        h1: "Désinfection de locaux à Casablanca",
        title: "Désinfection Casablanca | SOS Antinuisibles",
        description:
          "Désinfection à Casablanca pour logements, commerces, cuisines professionnelles et bureaux. Intervention planifiée et consignes de réintégration claires.",
        intro:
          "À Casablanca, la désinfection concerne fréquemment les locaux commerciaux, les cuisines professionnelles et les bureaux à forte fréquentation, en complément d'un nettoyage préalable.",
        contexte: [
          "Cuisines professionnelles et laboratoires de préparation.",
          "Commerces à forte fréquentation.",
          "Bureaux, plateaux partagés et salles de réunion.",
        ],
        faq: [
          {
            q: "Proposez-vous des désinfections périodiques ?",
            a: "Oui, dans le cadre d'un plan d'hygiène défini avec l'établissement.",
          },
          {
            q: "Quelles surfaces sont concernées ?",
            a: "Principalement les surfaces de contact, les zones de préparation et les sanitaires, selon le périmètre convenu.",
          },
        ],
        order: casaOrder,
      },
      "traitement-cafards": {
        h1: "Traitement des cafards à Casablanca",
        title: "Traitement cafards Casablanca | SOS Antinuisibles",
        description:
          "Traitement des cafards et blattes à Casablanca : cuisines, réserves, restaurants et immeubles. Localisation des foyers, traitement et suivi.",
        intro:
          "Les cafards sont l'un des motifs d'intervention les plus fréquents à Casablanca, en particulier dans les cuisines de restauration et les immeubles denses. Le traitement cible les foyers abrités et prend en compte le cycle de reproduction.",
        contexte: [
          "Snacks et restaurants : zones de cuisson, évacuations et réserves.",
          "Immeubles collectifs : colonnes techniques et gaines humides.",
          "Commerces alimentaires : arrière-boutiques et stockages.",
        ],
        faq: [
          {
            q: "Comment limiter le retour dans un restaurant ?",
            a: "Par un nettoyage quotidien approfondi, la réduction de l'humidité et un suivi régulier des zones sensibles.",
          },
          {
            q: "Traitez-vous les colonnes techniques d'immeuble ?",
            a: "Oui, avec l'accord du gestionnaire, car elles constituent souvent la voie de circulation principale.",
          },
        ],
        order: casaOrder,
      },
      "traitement-punaises-de-lit": {
        h1: "Traitement des punaises de lit à Casablanca",
        title: "Traitement punaises de lit Casablanca | SOS Antinuisibles",
        description:
          "Traitement des punaises de lit à Casablanca : appartements, hôtels et locations. Préparation du logement, intervention et contrôle après traitement.",
        intro:
          "À Casablanca, les punaises de lit se signalent principalement dans les appartements, les hôtels et les locations de courte durée. La rotation des occupants et les déplacements favorisent leur introduction.",
        contexte: [
          "Hôtels et résidences hôtelières : contrôle chambre par chambre.",
          "Locations de courte durée : intervention entre deux séjours.",
          "Appartements familiaux : traitement des chambres et textiles.",
        ],
        faq: [
          {
            q: "Comment gérer un hôtel sans interrompre l'exploitation ?",
            a: "En traitant les chambres par zones, selon un planning défini avec la direction de l'établissement.",
          },
          {
            q: "Le contrôle après traitement est-il utile ?",
            a: "Oui, il permet de vérifier l'absence de nouvelles éclosions et d'ajuster si nécessaire.",
          },
        ],
        order: casaOrder,
      },
      "traitement-rats-souris": {
        h1: "Traitement des rats et souris à Casablanca",
        title: "Traitement rats et souris Casablanca | SOS Antinuisibles",
        description:
          "Traitement des rats et souris à Casablanca : inspection, dispositifs adaptés, fermeture des points d'entrée et suivi pour professionnels et particuliers.",
        intro:
          "Les interventions contre les rongeurs à Casablanca concernent aussi bien des logements que des sites d'activité étendus. Le plan d'action tient compte de la taille du bâtiment et des flux de marchandises.",
        contexte: [
          "Plateformes logistiques et entrepôts : points de contrôle définis.",
          "Commerces de proximité : réserves et zones de livraison.",
          "Immeubles : sous-sols, parkings et locaux poubelles.",
        ],
        faq: [
          {
            q: "Proposez-vous un suivi pour les sites industriels ?",
            a: "Oui, avec des visites planifiées et un relevé des constats à chaque passage.",
          },
          {
            q: "Que faire en attendant l'intervention ?",
            a: "Limiter l'accès à la nourriture, refermer les conteneurs et éviter de déplacer les traces observées.",
          },
        ],
        order: casaOrder,
      },
      "traitement-moustiques": {
        h1: "Traitement des moustiques à Casablanca",
        title: "Traitement moustiques Casablanca | SOS Antinuisibles",
        description:
          "Traitement des moustiques à Casablanca : suppression des gîtes larvaires, traitement des abords, terrasses et espaces verts de résidences.",
        intro:
          "À Casablanca, les moustiques se développent autour des eaux stagnantes : regards, terrasses mal drainées, bassins et espaces verts de résidences. Le repérage de ces gîtes conditionne le résultat.",
        contexte: [
          "Résidences fermées avec espaces verts et bassins.",
          "Terrasses de cafés et restaurants en soirée.",
          "Zones techniques avec stagnation d'eau.",
        ],
        faq: [
          {
            q: "Peut-on traiter une résidence entière ?",
            a: "Oui, en coordination avec le syndic, en incluant les espaces communs et les points d'eau.",
          },
        ],
        order: casaOrder,
      },
      "traitement-fourmis": {
        h1: "Traitement des fourmis à Casablanca",
        title: "Traitement fourmis Casablanca | SOS Antinuisibles",
        description:
          "Traitement des fourmis à Casablanca : repérage des trajets, action sur la colonie, protection des cuisines, commerces et locaux professionnels.",
        intro:
          "À Casablanca, les fourmis pénètrent souvent par les seuils, les joints de dallage et les gaines, puis s'installent près des sources sucrées. Le traitement suit les trajets jusqu'à la colonie.",
        contexte: [
          "Commerces alimentaires et pâtisseries.",
          "Rez-de-chaussée d'immeubles et locaux avec cour.",
          "Bureaux avec espaces de pause.",
        ],
        faq: [
          {
            q: "Le traitement est-il compatible avec une activité alimentaire ?",
            a: "Oui, avec des précautions spécifiques et des créneaux adaptés à l'activité.",
          },
        ],
        order: casaOrder,
      },
      "traitement-termites": {
        h1: "Traitement des termites à Casablanca",
        title: "Traitement termites Casablanca | SOS Antinuisibles",
        description:
          "Diagnostic et traitement des termites à Casablanca : structures bois, huisseries et bâtiments anciens. Inspection préalable avant toute intervention.",
        intro:
          "À Casablanca, les termites concernent surtout les bâtiments anciens et les éléments en bois exposés à l'humidité. Le diagnostic délimite les zones touchées avant toute proposition d'intervention.",
        contexte: [
          "Immeubles anciens du centre : planchers et boiseries.",
          "Locaux en sous-sol ou mal ventilés.",
          "Projets de rénovation : contrôle avant travaux.",
        ],
        faq: [
          {
            q: "Comment se déroule le diagnostic ?",
            a: "Il consiste à inspecter les éléments en bois accessibles et les zones humides, puis à cartographier les secteurs concernés.",
          },
        ],
        order: casaOrder,
      },
      depigeonnisation: {
        h1: "Dépigeonnisation à Casablanca",
        title: "Dépigeonnisation Casablanca | SOS Antinuisibles",
        description:
          "Dépigeonnisation à Casablanca : protection des façades, terrasses techniques et toitures d'immeubles, hôtels, bureaux et bâtiments industriels.",
        intro:
          "À Casablanca, les pigeons occupent les terrasses techniques, les toitures d'entrepôts et les corniches d'immeubles. L'intervention protège ces zones et réduit les possibilités d'installation.",
        contexte: [
          "Toitures d'entrepôts et bâtiments industriels.",
          "Immeubles de bureaux : façades et corniches.",
          "Hôtels : terrasses et balcons visibles par la clientèle.",
        ],
        faq: [
          {
            q: "Intervenez-vous sur de grandes surfaces de toiture ?",
            a: "Oui, après visite technique permettant de définir les dispositifs adaptés au support.",
          },
        ],
        order: casaOrder,
      },
      "services-professionnels": {
        h1: "Services antinuisibles pour professionnels à Casablanca",
        title: "Services antinuisibles professionnels Casablanca | SOS Antinuisibles",
        description:
          "Antinuisibles pour professionnels à Casablanca : commerces, entreprises, entrepôts et sites industriels. Inspection, traitements et contrats périodiques.",
        intro:
          "SOS Antinuisibles accompagne les commerces, entreprises, entrepôts et sites industriels de Casablanca avec un plan d'intervention adapté au rythme d'activité et à la taille des locaux.",
        contexte: [
          "Sites industriels : plan de surveillance et points de contrôle.",
          "Commerces : interventions planifiées hors affluence.",
          "Bureaux et sièges : traitements discrets et documentés.",
        ],
        faq: [
          {
            q: "Comment se met en place un contrat périodique ?",
            a: "Après une visite initiale, la fréquence et le périmètre sont définis puis formalisés dans une proposition.",
          },
          {
            q: "Fournissez-vous un suivi écrit des passages ?",
            a: "Oui, un compte rendu peut être remis à chaque intervention.",
          },
        ],
        order: casaOrder,
      },
      "restaurants-hotels": {
        h1: "Antinuisibles pour restaurants, cafés et hôtels à Casablanca",
        title: "Antinuisibles restaurants et hôtels Casablanca | SOS Antinuisibles",
        description:
          "Interventions antinuisibles pour restaurants, snacks, cafés et hôtels à Casablanca : cuisines, réserves, chambres et parties communes.",
        intro:
          "La restauration et l'hôtellerie casablancaises fonctionnent en flux continu. Les interventions y sont planifiées, discrètes et suivies, avec une attention particulière aux cuisines et aux zones de stockage.",
        contexte: [
          "Cuisines et plonges à activité intensive.",
          "Réserves et zones de réception des marchandises.",
          "Chambres d'hôtel et parties communes.",
        ],
        faq: [
          {
            q: "Comment limiter l'impact sur le service ?",
            a: "En planifiant les passages en dehors des heures d'affluence et en traitant par zones.",
          },
          {
            q: "Proposez-vous un plan de prévention pour un établissement ?",
            a: "Oui, avec des visites régulières et des recommandations d'hygiène adaptées aux locaux.",
          },
        ],
        order: casaOrder,
      },
    },
  },
};

function relocateServices(source: CityContent["services"], fromCity: string, toCity: string) {
  return JSON.parse(
    JSON.stringify(source)
      .replaceAll(fromCity, toCity)
      .replaceAll("par téléphone au 0680015903 ou sur WhatsApp", "via le formulaire de devis ou WhatsApp")
      .replaceAll("au 0680015903", ""),
  ) as CityContent["services"];
}

const agadir: CityContent = {
  info: cityInfo.agadir,
  title: "SOS Antinuisibles Agadir | Dératisation et désinsectisation",
  description:
    "Entreprise de lutte contre les nuisibles à Agadir : dératisation, désinsectisation et désinfection pour particuliers, commerces, hôtels et syndics. Devis sur demande.",
  h1: "SOS Antinuisibles Dératisation, désinsectisation et désinfection à Agadir",
  intro: [
    "SOS Antinuisibles Agadir intervient auprès des particuliers et des professionnels du Grand Agadir pour identifier un nuisible, proposer un traitement adapté et mettre en place des mesures de prévention.",
    "Agadir mêle immeubles du centre, villas, résidences touristiques, hôtels et commerces de proximité. L'humidité côtière, les cuisines professionnelles et les parties communes des résidences demandent une approche adaptée à chaque bâtiment.",
    "Vous pouvez décrire votre situation via le formulaire de devis ou envoyer une photo du nuisible : notre équipe vous oriente vers le service correspondant et organise l'intervention.",
  ],
  contexteLocal: [
    {
      title: "Hôtels et résidences touristiques",
      text: "Les établissements d'hébergement demandent des interventions discrètes, planifiées entre deux occupations ou hors des heures d'arrivée. Cuisines, chambres et locaux techniques sont traités séparément.",
    },
    {
      title: "Centre-ville et Talborjt",
      text: "Les immeubles mitoyens et les commerces alimentaires du centre facilitent la circulation des cafards et des rongeurs. Un traitement cohérent avec les parties communes donne de meilleurs résultats.",
    },
    {
      title: "Villas, Founty et zones résidentielles",
      text: "Jardins, terrasses et locaux poubelles offrent des points d'entrée et des gîtes pour moustiques, fourmis et rongeurs. L'inspection porte aussi sur les abords du bâtiment.",
    },
    {
      title: "Restaurants, cafés et commerces",
      text: "Les cuisines, réserves et zones de livraison nécessitent des créneaux adaptés à l'activité, avec des consignes claires pour la réouverture.",
    },
  ],
  publics: [
    "Particuliers : maisons, appartements et villas",
    "Syndics et résidences",
    "Restaurants, cafés et hôtels",
    "Commerces et bureaux",
    "Établissements professionnels et entrepôts",
  ],
  quartiersList: [
    { name: "Talborjt", note: "Centre et commerces" },
    { name: "Founty", note: "Villas et résidences" },
    { name: "Hay Mohammadi", note: "Quartier résidentiel" },
    { name: "Dakhla", note: "Secteur urbain" },
    { name: "Anza", note: "Littoral nord" },
    { name: "Tikiouine", note: "Périphérie" },
  ],
  faq: [
    {
      q: "Quels types de nuisibles traitez-vous à Agadir ?",
      a: "Rats, souris, cafards, punaises de lit, fourmis, moustiques, termites et pigeons, ainsi que d'autres situations après identification sur place.",
    },
    {
      q: "Les produits utilisés sont-ils dangereux pour les enfants ?",
      a: "Les produits utilisés sont homologués et appliqués par des techniciens formés, avec des consignes précises avant et après intervention.",
    },
    {
      q: "Intervenez-vous partout à Agadir ?",
      a: "Nos interventions couvrent Agadir et ses environs, notamment Talborjt, Founty, Hay Mohammadi, Dakhla, Anza et Tikiouine.",
    },
    {
      q: "Proposez-vous des contrats périodiques pour les entreprises ?",
      a: "Oui, avec une fréquence définie selon l'activité, la surface et l'historique du site.",
    },
    {
      q: "Comment obtenir un devis à Agadir ?",
      a: "Décrivez votre situation via le formulaire de devis, par téléphone au 0755806923 ou sur WhatsApp avec une photo du nuisible.",
    },
    {
      q: "Travaillez-vous avec les syndics d'immeubles ?",
      a: "Oui. Pour une résidence, l'intervention est préparée avec le syndic afin de traiter les parties communes et les logements concernés de façon cohérente.",
    },
    {
      q: "Puis-je envoyer une photo avant l'intervention ?",
      a: "Oui, c'est même recommandé : une photo nette du nuisible ou des traces observées permet une première orientation avant l'inspection.",
    },
    {
      q: "Intervenez-vous dans les restaurants et hôtels d'Agadir ?",
      a: "Oui, avec des interventions planifiées selon les horaires de service et un suivi possible sous forme de contrat périodique.",
    },
  ],
  services: relocateServices(cityDraft.rabat.services, "Rabat", "Agadir"),
};

export const cities: Record<"rabat" | "casablanca" | "agadir", CityContent> = {
  ...cityDraft,
  agadir,
};

export const isCitySlug = (slug: string): slug is LaunchedCitySlug =>
  isCityLaunched(slug) && slug in cities;

/** Libellés des pages locales spécifiques (hors catalogue de services). */
export const cityOnlyPages: Record<string, { name: string; short: string }> = {
  "services-professionnels": {
    name: "Services professionnels",
    short: "Inspection, traitements et contrats périodiques pour les entreprises.",
  },
  "restaurants-hotels": {
    name: "Restaurants et hôtels",
    short: "Cuisines, réserves, chambres et parties communes.",
  },
};
