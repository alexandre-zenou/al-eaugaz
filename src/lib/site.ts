/**
 * Single source of truth pour À l'eau gaz (Villiers-sur-Marne, Val-de-Marne).
 * NAP, navigation et copy French vivent ici — une seule édition propage partout.
 *
 * ⚠️ Placeholders à confirmer avant mise en ligne (voir brief.md) :
 *   email, adresse exacte de la rue, horaires, note Google (rating), SIRET.
 */

export type IconKey =
  | "droplet"
  | "leak"
  | "pipe"
  | "alert"
  | "flame"
  | "tools"
  | "wrench"
  | "bath"
  | "bolt"
  | "home"
  | "phone"
  | "arrow"
  | "check"
  | "star"
  | "shield"
  | "clock"
  | "pin"
  | "quote"
  | "calendar"
  | "euro";

/** Equipment family used to filter the partner-brand strip per service. */
export type BrandTag = "pac" | "chaudiere" | "climatisation" | "ventilation";

export type Service = {
  slug: string;
  title: string;
  /** Short line for the card grid. */
  short: string;
  /** Lead paragraph on the service page. */
  intro: string;
  icon: IconKey;
  /** What we do, shown as a checklist. */
  bullets: string[];
  /** Tell-tale signs the visitor needs this service. */
  signs: string[];
  /** Pricing posture, e.g. "Devis gratuit". */
  priceNote: string;
  /** Equipment family for the partner-brand strip (omit to hide the strip). */
  brandTag?: BrandTag;
};

export const site = {
  name: "À l'eau gaz",
  legalName: "A L'EAUGAZ VERT",
  tagline:
    "Chauffage · Pompe à chaleur · Climatisation · Plomberie · Île-de-France",
  url: "https://www.aleaugaz.fr",
  locale: "fr_FR",
  phone: {
    display: "01 49 30 47 34",
    tel: "+33149304734",
  },
  whatsapp: {
    display: "06 07 83 44 36",
    // wa.me attend le numéro international sans "+" ni espaces.
    link: "https://wa.me/33607834436",
  },
  email: "contact@aleaugaz.fr",
  facebook: "",
  address: {
    street: "Villiers-sur-Marne",
    postalCode: "94350",
    city: "Villiers-sur-Marne",
    region: "Île-de-France",
    country: "FR",
  },
  geo: { lat: 48.8286, lng: 2.5459 },
  hours: {
    office: "Lundi – Vendredi : 08h00 – 19h00 · Samedi : 09h00 – 17h00",
    emergency: "Dépannage et astreinte : nous consulter 7j/7",
  },
  rating: { value: "4,9", count: 27 },
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Zones", href: "/zones" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  eyebrow:
    "Confort thermique · Villiers-sur-Marne · Val-de-Marne · Depuis 30 ans",
  titleLines: ["Votre confort", "thermique", "en Île-de-France."],
  accentWord: "thermique",
  subtitle:
    "Pompe à chaleur, chaudière gaz, climatisation réversible ou plomberie : À l'eau gaz installe, entretient et dépanne tous vos équipements de confort. Artisan certifié RGE et Professionnel du Gaz, fort de 30 ans d'expérience, partout dans le Val-de-Marne et l'est parisien.",
  chips: [
    { icon: "shield" as IconKey, label: "Certifié RGE & PG" },
    { icon: "clock" as IconKey, label: "Réactif 7j/7" },
    { icon: "euro" as IconKey, label: "Devis gratuit" },
    { icon: "star" as IconKey, label: "20° toute l'année" },
  ],
};

export const trust = {
  items: [
    {
      icon: "shield" as IconKey,
      label: "Certifié RGE · Professionnel du Gaz (PG)",
    },
    { icon: "clock" as IconKey, label: "Dépannage rapide · joignables 7j/7" },
    { icon: "euro" as IconKey, label: "Devis gratuit et sans engagement" },
    {
      icon: "star" as IconKey,
      label: "30 ans d'expérience en confort thermique",
    },
  ],
};

export const brands = {
  eyebrow: "Le matériel que nous posons",
  title: "Des marques fiables, installées par un artisan certifié.",
  text: "Nous installons et entretenons les équipements des fabricants les plus reconnus — pour des systèmes performants, durables et éligibles aux aides à la rénovation énergétique (MaPrimeRénov', CEE).",
  list: [
    {
      name: "Daikin",
      note: "Pompe à chaleur · Climatisation",
      tags: ["pac", "climatisation"],
    },
    {
      name: "Mitsubishi Electric",
      note: "PAC · Climatisation",
      tags: ["pac", "climatisation"],
    },
    {
      name: "Atlantic",
      note: "Pompes à chaleur · Eau chaude",
      tags: ["pac", "chaudiere"],
    },
    { name: "Viessmann", note: "Chaudières gaz · PAC", tags: ["chaudiere", "pac"] },
    {
      name: "De Dietrich",
      note: "Chaudières gaz à condensation",
      tags: ["chaudiere"],
    },
    { name: "Saunier Duval", note: "Chaudières gaz", tags: ["chaudiere"] },
    { name: "Frisquet", note: "Chaudières gaz haut de gamme", tags: ["chaudiere"] },
    { name: "ELM Leblanc", note: "Chaudières gaz", tags: ["chaudiere"] },
    {
      name: "Chaffoteaux",
      note: "Chaudières · Chauffe-eau",
      tags: ["chaudiere"],
    },
    { name: "Vaillant", note: "Chaudières · PAC", tags: ["chaudiere", "pac"] },
  ] as { name: string; note: string; tags: BrandTag[] }[],
};

export const services: Service[] = [
  {
    slug: "pompe-a-chaleur",
    title: "Pompe à chaleur",
    short: "Installation et entretien de PAC air/air et air/eau.",
    intro:
      "La pompe à chaleur est aujourd'hui la solution de chauffage la plus efficace énergétiquement. À l'eau gaz étudie votre projet, dimensionne l'installation, pose les équipements et assure leur entretien — en vous faisant bénéficier des aides MaPrimeRénov' et CEE grâce à notre qualification RGE.",
    icon: "bolt",
    bullets: [
      "Étude et dimensionnement adaptés à votre logement",
      "Pose de PAC air/air et air/eau",
      "Mise en service et réglages sur mesure",
      "Entretien annuel avec attestation",
    ],
    signs: [
      "Votre facture de chauffage est trop élevée",
      "Vous souhaitez réduire votre empreinte carbone",
      "Vous voulez profiter des aides à la rénovation énergétique",
    ],
    priceNote: "Devis gratuit · Aide MaPrimeRénov' possible",
    brandTag: "pac",
  },
  {
    slug: "chauffage-gaz",
    title: "Chauffage & chaudière gaz",
    short: "Installation, remplacement et entretien de chaudières gaz.",
    intro:
      "Chaudière gaz à condensation neuve, remplacement d'un ancien modèle ou entretien annuel obligatoire : en tant que Professionnel du Gaz (PG), À l'eau gaz intervient sur toutes les marques pour un chauffage sûr, économique et performant.",
    icon: "flame",
    bullets: [
      "Installation de chaudière gaz à condensation",
      "Remplacement de chaudière ancienne",
      "Entretien annuel obligatoire avec attestation",
      "Mise en conformité et sécurité gaz (PG)",
    ],
    signs: [
      "Votre chaudière s'arrête ou ne redémarre plus",
      "Votre installation date de plus de 15 ans",
      "Votre facture de gaz est anormalement élevée",
    ],
    priceNote: "Devis gratuit",
    brandTag: "chaudiere",
  },
  {
    slug: "climatisation",
    title: "Climatisation réversible",
    short: "Installation et entretien de climatiseurs mono et multisplit.",
    intro:
      "Un climatiseur réversible bien dimensionné rafraîchit l'été et chauffe l'hiver. À l'eau gaz installe des systèmes mono et multisplit dans vos espaces de vie ou professionnels, et assure un entretien régulier pour garantir performances et longévité — le fameux 20° toute l'année.",
    icon: "bolt",
    bullets: [
      "Étude et dimensionnement de votre projet",
      "Pose de climatiseurs mono et multisplit",
      "Climatisation réversible pour le chauffage hivernal",
      "Entretien et nettoyage des unités",
    ],
    signs: [
      "Vos pièces surchauffent en été",
      "Vous voulez un système chauffage / rafraîchissement tout-en-un",
      "Votre climatiseur existant perd en efficacité",
    ],
    priceNote: "Devis gratuit",
    brandTag: "climatisation",
  },
  {
    slug: "plomberie",
    title: "Plomberie générale",
    short: "Dépannage, rénovation et équipements sanitaires.",
    intro:
      "De la fuite d'eau au remplacement d'un équipement sanitaire, À l'eau gaz assure tous vos travaux de plomberie avec le même soin que nos installations de chauffage : diagnostic clair, intervention propre et devis transparent.",
    icon: "pipe",
    bullets: [
      "Recherche et réparation de fuite",
      "Remplacement de robinetterie et sanitaires",
      "Installation et raccordement d'équipements",
      "Débouchage et petites urgences plomberie",
    ],
    signs: [
      "Une fuite d'eau ou une trace d'humidité apparaît",
      "Votre robinetterie ou vos sanitaires sont vétustes",
      "Vous rénovez une pièce d'eau",
    ],
    priceNote: "Devis gratuit",
  },
  {
    slug: "depannage-entretien",
    title: "Dépannage & entretien",
    short: "Interventions rapides et entretien de vos équipements.",
    intro:
      "Une panne de chauffage, un équipement qui faiblit ? À l'eau gaz intervient rapidement dans le Val-de-Marne et l'est parisien, et vous propose un entretien régulier pour éviter les pannes et prolonger la durée de vie de vos installations.",
    icon: "tools",
    bullets: [
      "Dépannage chaudière, PAC et climatisation",
      "Entretien annuel avec attestation",
      "Diagnostic précis et devis avant intervention",
      "Conseils pour optimiser vos consommations",
    ],
    signs: [
      "Votre équipement est en panne ou fait du bruit",
      "Vous n'avez pas fait entretenir votre chaudière cette année",
      "Vos consommations augmentent sans raison",
    ],
    priceNote: "Devis gratuit · Intervention rapide",
    brandTag: "chaudiere",
  },
  {
    slug: "eau-chaude-sanitaire",
    title: "Eau chaude sanitaire",
    short: "Chauffe-eau thermodynamique, ballon, remplacement, entretien.",
    intro:
      "La production d'eau chaude représente une part importante de votre consommation. Nous installons des solutions performantes — chauffe-eau thermodynamique, ballon, préparateur sur chaudière — dimensionnées précisément pour vos besoins.",
    icon: "droplet",
    bullets: [
      "Pose de chauffe-eau thermodynamique",
      "Installation et remplacement de ballon",
      "Détartrage et entretien de votre installation",
      "Conseil sur les aides disponibles",
    ],
    signs: [
      "Votre eau chaude est insuffisante ou coûteuse",
      "Votre cumulus a plus de dix ans",
      "Votre ballon fuit ou disjoncte",
    ],
    priceNote: "Devis gratuit · Aide possible",
    brandTag: "chaudiere",
  },
  {
    slug: "renovation-salle-de-bain",
    title: "Rénovation salle de bain",
    short: "Rénovation complète de vos pièces d'eau, clé en main.",
    intro:
      "Douche à l'italienne, remplacement de baignoire, nouvelle robinetterie ou rénovation complète : À l'eau gaz gère votre projet de salle de bain de bout en bout — plomberie, sanitaires et finitions — pour un résultat soigné et durable.",
    icon: "bath",
    bullets: [
      "Conception et conseil sur votre projet",
      "Dépose de l'ancienne installation",
      "Plomberie, raccordements et pose des sanitaires",
      "Finitions soignées et propres",
    ],
    signs: [
      "Votre salle de bain est vétuste ou peu pratique",
      "Vous voulez remplacer une baignoire par une douche",
      "Vous cherchez un seul artisan pour tout gérer",
    ],
    priceNote: "Devis gratuit sur mesure",
  },
  {
    slug: "renovation-energetique",
    title: "Rénovation énergétique & aides",
    short: "Accompagnement MaPrimeRénov', CEE et conseils travaux.",
    intro:
      "Remplacer une vieille chaudière par une pompe à chaleur, améliorer votre confort tout en réduisant vos factures : en tant qu'artisan RGE, À l'eau gaz vous accompagne dans le choix des équipements et le montage de vos dossiers d'aides à la rénovation énergétique.",
    icon: "shield",
    bullets: [
      "Bilan de votre installation actuelle",
      "Préconisation des équipements les plus adaptés",
      "Accompagnement MaPrimeRénov' et CEE",
      "Travaux réalisés par un artisan certifié RGE",
    ],
    signs: [
      "Vous chauffez encore au fioul ou avec une chaudière ancienne",
      "Vous souhaitez réduire durablement vos factures",
      "Vous voulez profiter des aides sans vous perdre dans les démarches",
    ],
    priceNote: "Devis gratuit · Aides selon éligibilité",
  },
];

export const method = {
  eyebrow: "Notre méthode",
  title: "Simple, transparent, sans surprise.",
  steps: [
    {
      n: "01",
      title: "Votre appel ou demande",
      text: "On vous écoute, on évalue la situation et on vous oriente vers la meilleure solution — par téléphone ou WhatsApp.",
    },
    {
      n: "02",
      title: "Diagnostic et devis",
      text: "Nous nous déplaçons, établissons un diagnostic précis et vous remettons un devis clair et détaillé.",
    },
    {
      n: "03",
      title: "Intervention certifiée",
      text: "Nous intervenons dans les règles de l'art, avec le matériel adapté, en artisan RGE et Professionnel du Gaz.",
    },
    {
      n: "04",
      title: "Suivi et entretien",
      text: "Nous assurons le suivi de vos installations et vous proposons un entretien régulier pour votre tranquillité.",
    },
  ],
};

export const stats = [
  { value: 30, suffix: "+", label: "ans d'expérience" },
  { value: 4, suffix: "", label: "métiers : PAC, gaz, clim, plomberie" },
  { value: 7, suffix: "j/7", label: "réactivité pour vos dépannages" },
  { value: 100, suffix: "%", label: "certifié RGE & Professionnel du Gaz" },
] as const;

export const zones = {
  eyebrow: "Zones d'intervention",
  title: "Val-de-Marne & est parisien.",
  text: "Basés à Villiers-sur-Marne (94), nous intervenons dans tout le Val-de-Marne et l'est de l'Île-de-France — du Plessis-Trévise à Paris. Contactez-nous pour vérifier les délais d'intervention dans votre secteur.",
  primary: "Villiers-sur-Marne",
  list: [
    "Villiers-sur-Marne",
    "Le Plessis-Trévise",
    "Champigny-sur-Marne",
    "Chennevières-sur-Marne",
    "Bry-sur-Marne",
    "Noisy-le-Grand",
    "Créteil",
    "Saint-Maur-des-Fossés",
    "Nogent-sur-Marne",
    "Vincennes",
    "Fontenay-sous-Bois",
    "Paris",
  ],
};

export const testimonials = [
  {
    quote:
      "Remplacement de notre vieille chaudière par une pompe à chaleur, du conseil jusqu'aux aides MaPrimeRénov'. Travail propre et dans les délais. Facture de chauffage nettement réduite.",
    name: "Karim B.",
    context: "Villiers-sur-Marne (94)",
  },
  {
    quote:
      "Entretien annuel de chaudière gaz fait sérieusement, artisan ponctuel et de bon conseil, attestation remise dans la foulée. Je recommande sans hésiter.",
    name: "Sylvie M.",
    context: "Champigny-sur-Marne (94)",
  },
  {
    quote:
      "Panne de chauffage un dimanche, joignables tout de suite sur WhatsApp et intervention le lendemain matin. Réactivité au top, prix correct.",
    name: "Jean-Pierre R.",
    context: "Le Plessis-Trévise (94)",
  },
  {
    quote:
      "Climatisation réversible installée dans le salon et deux chambres. Propre, bien expliqué, on a enfin 20° toute l'année. Rien à redire.",
    name: "Nathalie D.",
    context: "Saint-Maur-des-Fossés (94)",
  },
  {
    quote:
      "Rénovation complète de la salle de bain, un seul interlocuteur du début à la fin. Résultat soigné et délais tenus. Merci !",
    name: "Antoine & Léa P.",
    context: "Nogent-sur-Marne (94)",
  },
];

export const faq = [
  {
    q: "Quels sont vos horaires ?",
    a: "Nous sommes joignables du lundi au vendredi de 08h00 à 19h00 et le samedi de 09h00 à 17h00. Pour un dépannage urgent, contactez-nous par téléphone ou WhatsApp : nous faisons notre possible pour intervenir au plus vite, 7j/7.",
  },
  {
    q: "Êtes-vous certifiés RGE ?",
    a: "Oui. À l'eau gaz est certifié RGE (Reconnu Garant de l'Environnement) et Professionnel du Gaz (PG). Ces qualifications garantissent un travail conforme et vous permettent de bénéficier des aides à la rénovation énergétique (MaPrimeRénov', CEE).",
  },
  {
    q: "Dans quels secteurs intervenez-vous ?",
    a: "Nous intervenons dans tout le Val-de-Marne (94) et l'est de l'Île-de-France : Villiers-sur-Marne, Le Plessis-Trévise, Champigny-sur-Marne, Créteil, Saint-Maur, Vincennes et jusqu'à Paris. Contactez-nous pour vérifier les délais dans votre secteur.",
  },
  {
    q: "Proposez-vous un devis gratuit ?",
    a: "Oui, tous nos devis sont gratuits et sans engagement. Nous nous déplaçons pour évaluer votre projet, puis nous vous remettons un devis clair et détaillé avant toute intervention.",
  },
  {
    q: "Puis-je bénéficier d'aides pour mon installation ?",
    a: "Oui, selon votre projet et vos revenus, vous pouvez bénéficier de MaPrimeRénov', des Certificats d'Économie d'Énergie (CEE) et d'autres dispositifs. En tant qu'artisan RGE, nous vous accompagnons dans le montage de votre dossier d'aides.",
  },
  {
    q: "Intervenez-vous en urgence ?",
    a: "Pour un dépannage urgent (panne de chauffage, fuite), contactez-nous par téléphone au 01 49 30 47 34 ou par WhatsApp. Nous nous efforçons d'intervenir dans les meilleurs délais, y compris le week-end.",
  },
  {
    q: "Depuis combien de temps exercez-vous ?",
    a: "Fort de 30 ans d'expérience dans le confort thermique, À l'eau gaz maîtrise l'installation, l'entretien et le dépannage de pompes à chaleur, chaudières gaz, climatisations et de la plomberie, dans le Val-de-Marne et l'est parisien.",
  },
];

export const ctaBand = {
  title: "Un projet de chauffage, une panne, une rénovation ? Parlons-en.",
  text: "Appelez-nous, écrivez-nous sur WhatsApp ou demandez un devis gratuit. À l'eau gaz intervient dans tout le Val-de-Marne et l'est parisien.",
};
