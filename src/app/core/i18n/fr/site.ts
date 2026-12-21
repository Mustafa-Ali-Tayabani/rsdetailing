import { SiteText } from '../en/site';

/** Every French word on the site apart from the service pages. Same shape as ../en/site.ts. */
export const SITE_FR: SiteText = {
  canton: 'Genève',
  skipLink: 'Aller au contenu',
  loading: 'Chargement',
  themeToggle: 'Passer en mode clair ou sombre',

  nav: {
    label: 'Principal',
    home: 'Accueil RS Detailing',
    welcome: 'Accueil',
    workshop: 'L’atelier',
    services: 'Nos services',
    prices: 'Tarifs',
    advantages: 'Avantages',
    contact: 'Contact',
    book: 'Prendre rendez-vous',
    menu: 'Menu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    otherLanguage: 'English version',
    packagesFrom: 'Forfaits dès',
    megaLede: 'Choisissez votre véhicule et voyez exactement ce qui est inclus.',
    megaCta: 'Choisir mon forfait',
  },

  hours: {
    short: 'Du lundi au vendredi, de 9h00 à 17h00',
    weekdays: 'Du lundi au vendredi',
    weekdayTimes: '9h00 – 17h00',
    weekend: 'Samedi et dimanche',
    closed: 'fermé',
    weekendClosed: 'Samedi et dimanche fermé',
  },

  footer: {
    ctaBefore: 'Prêts quand',
    ctaEm: 'vous',
    ctaAfter: 'l’êtes.',
    about:
      'Detailing auto et moto, polissage et protection céramique à Carouge, Genève. Depuis 2021.',
    services: 'Services',
    explore: 'Découvrir',
    priceList: 'Liste des prix',
    recentWork: 'Réalisations',
    hours: 'Horaires',
    workshop: 'Atelier',
  },

  cursor: {
    book: 'Réserver',
    open: 'Voir',
    next: 'Suivant',
    drag: 'Glisser',
    explore: 'Explorer',
    go: 'Y aller',
    view: 'Voir',
    send: 'Envoyer',
  },

  common: {
    home: 'Accueil',
    learnMore: 'En savoir plus',
    seePackages: 'Voir les forfaits',
    seePrices: 'Voir les prix',
    optional: 'En option',
    benefits: 'Avantages',
    nextService: 'Service suivant',
    priceBetween: 'Prix entre',
  },

  film: {
    videoLabel:
      'Au fil du défilement, une voiture de sport rouge arrive sale à l’atelier RS Detailing, est lavée, polie et protégée, puis reprend la route',
    meter: 'Micro-rayures éliminées',
    scroll: 'Défiler',
    chapters: [
      {
        step: 'Arrivée à l’atelier',
        railLabel: 'Arrivée',
        title: 'Révélez l’éclat de votre véhicule',
        text: 'Confiez-nous votre voiture et découvrez l’art du detailing redéfini. RS Detailing, où la perfection rencontre la route.',
      },
      {
        step: 'Lavage et décontamination',
        railLabel: 'Lavage',
        title: 'Propre avant de briller',
        text: 'Prélavage, lavage et séchage à la main. Jantes démontées et décontaminées, passages de roues, étriers de freins et compartiment moteur nettoyés. Dépôts routiers retirés de la peinture.',
      },
      {
        step: 'Correction de la peinture',
        railLabel: 'Correction',
        title: 'Moins de rayures. Plus de profondeur.',
        text: 'Jusqu’à trois passes de polissage éliminent environ 90 % des micro-rayures, y compris sur les parties laquées, les feux arrière et les seuils de porte. Contrôlé par un rapport d’épaisseur du vernis.',
      },
      {
        step: 'Protection céramique',
        railLabel: 'Céramique',
        title: 'Protégée pour des années',
        text: 'Céramique sur la carrosserie pour 36 mois minimum, ainsi que sur les joints, les plastiques extérieurs, les jantes et les étriers. Protection UV, pas de ternissement, l’eau perle et glisse.',
      },
      {
        step: 'Retour sur la route',
        railLabel: 'Route',
        title: 'Où la perfection rencontre la route',
        text: 'Chaque véhicule reçoit un traitement sur mesure, par une équipe qualifiée. Du lundi au vendredi, de 9h00 à 17h00.',
      },
    ],
  },

  welcome: {
    imageAlt: 'Une Porsche 911 classique dans l’atelier RS Detailing',
    kicker: 'Bienvenue chez RS Detailing',
    title: 'Ateliers de detailing automobile à Genève',
    statement:
      'RS Detailing, situé au cœur de Genève, est l’épicentre de l’excellence en esthétique automobile. Fondée en 2021, notre entreprise s’est forgé une réputation inégalée en offrant des services de detailing exceptionnels.',
    lede: 'Spécialisés dans le polissage de carrosserie et la protection de peinture, nous sommes dédiés à sublimer chaque détail de votre véhicule. Notre équipe qualifiée allie passion et expertise pour garantir des résultats qui dépassent vos attentes. Chez RS Detailing, chaque voiture reçoit un traitement personnalisé, ce qui fait de nous le choix préféré des passionnés de véhicules à Genève.',
    years: 'ans d’expérience',
    features: [
      {
        title: 'Entretien simplifié',
        text: 'Une peinture protégée reste propre plus longtemps et se lave facilement.',
      },
      {
        title: 'Protection UV',
        text: 'Un bouclier contre les dégâts du soleil sur la peinture et les joints.',
      },
      {
        title: 'Anti-décoloration',
        text: 'Les couleurs gardent leur profondeur au lieu de pâlir.',
      },
      {
        title: 'Protection des surfaces',
        text: 'Une couche dure entre votre peinture et la route.',
      },
    ],
  },

  servicesTrack: {
    kicker: 'Nos services',
    title: 'Découvrez nos services',
  },

  pricing: {
    kicker: 'Liste des prix',
    title: 'Nos forfaits',
    lede: 'Choisissez votre véhicule et le niveau de soin. Le prix et le contenu se mettent à jour au fil de vos choix. Prix en francs suisses.',
    vehicleStep: 'Votre véhicule',
    packageStep: 'Votre forfait',
    vehicleGroup: 'Catégorie de véhicule',
    packageGroup: 'Forfait',
    selected: 'Sélectionné',
    plus: 'plus :',
    book: (pkg: string) => `Réserver ${pkg}`,
    bookMessage: (pkg: string, vehicle: string) =>
      `Le forfait ${pkg} m’intéresse pour mon véhicule (${vehicle}).`,
    note: '*Durée minimale de la protection céramique. Renseignez-vous à l’atelier sur les conditions.',
    categories: [
      { label: 'Coupé, GT, Supercar', short: 'coupé' },
      { label: 'Berline, Break, Petit SUV', short: 'berline' },
      { label: 'Monospace, Grand SUV, Supercar', short: 'monospace' },
    ],
    meterLabels: ['Passes de polissage', 'Céramique carrosserie', 'Micro-rayures éliminées'],
    packages: [
      {
        name: 'Éclat Initial',
        subtitle: 'Extérieur & intérieur',
        includesLower: '',
        items: [
          'Prélavage',
          'Lavage manuel',
          'Rinçage',
          'Séchage manuel',
          'Lavage et décontamination des jantes (avec démontage)',
          'Lavage des flancs de pneus',
          'Lavage des passages de roues et des étriers de freins',
          'Nettoyage du compartiment moteur',
        ],
        meterValues: ['Aucune', 'Non inclus', 'Non inclus'],
      },
      {
        name: 'Avancé Prestige',
        subtitle: 'Extérieur & intérieur',
        includesLower: 'Tout le pack classique',
        items: [
          'Dépoussiérage approfondi (pinceau)',
          'Nettoyage approfondi des surfaces',
          'Nettoyage & nutrition des sièges en cuir',
          'Décontamination & suppression des dépôts routiers',
          'Polissage carrosserie 2 passes',
          'Nutrition et lustrage du vernis',
          'Cire naturelle de carnauba',
          'Traitement hydrophobe',
          'Finition satinée des pneus',
        ],
        meterValues: ['2 passes', 'Non inclus', 'Polissage 2 passes'],
      },
      {
        name: 'Élégance Absolue',
        subtitle: 'Extérieur & intérieur',
        includesLower: 'Tout le pack classique & avancé',
        items: [
          'Suppression des résidus de poussière de freins sur les jantes',
          'Protocole de polissage avec rapport de mesures d’épaisseur de vernis',
          'Polissage 3 passes. Suppression de 90 % des micro-rayures, y compris les parties laquées, les feux arrière et les seuils de porte',
          'Céramique carrosserie, pour la brillance et la protection. Durée minimum 36 mois*',
          'Céramique sur les joints et plastiques extérieurs. Durée 12 mois*',
          'Céramique sur les jantes et les étriers de freins. Durée 12 mois*',
        ],
        meterValues: ['3 passes', '36 mois minimum*', 'Environ 90 %'],
      },
    ],
  },

  beforeAfter: {
    label: 'Avant et après : faites glisser pour comparer',
    afterAlt: 'La même voiture après le detailing : une peinture rouge profonde et brillante',
    beforeAlt: 'La voiture avant le detailing : une peinture terne et poussiéreuse',
    before: 'Avant',
    after: 'Après',
    range: 'Position avant / après',
  },

  advantages: {
    kicker: 'Avantages',
    title: 'Nos atouts',
    items: [
      { title: 'Expertise', text: 'Savoir-faire automobile d’exception chez RS Detailing.' },
      { title: 'Personnalisable', text: 'Des services personnalisés pour votre véhicule.' },
      { title: 'Qualité supérieure', text: 'Qualité exceptionnelle, chaque détail compte.' },
      { title: 'Éventail complet', text: 'Services complets, du polissage à la céramique.' },
      { title: 'Protection avancée', text: 'Protection céramique pour un éclat durable.' },
      {
        title: 'Passion et engagement',
        text: 'Une équipe passionnée qui redéfinit l’art du detailing.',
      },
    ],
  },

  partners: {
    title: 'Nos partenaires',
    lede: 'Les marques et spécialistes avec qui nous travaillons.',
  },

  work: {
    title: 'Récemment à l’atelier',
    lede: 'En direct de l’atelier de Carouge. Plus de réalisations chaque semaine sur Instagram.',
    previous: 'Précédent',
    next: 'Suivant',
    reelsLabel: 'Vidéos de nos réalisations',
    sound: 'Son',
    follow: 'Suivre sur Instagram',
    reels: [
      'Polissage carrosserie',
      'Polissage carrosserie',
      'Intérieur et extérieur',
      'Detailing',
      'Detailing',
    ],
    posts: [
      'Selle personnalisée BMW GS 1250, réparation de selle',
      'Restauration des cuirs intérieurs et polissage',
      'Voici pourquoi réaliser un polissage sur votre véhicule',
      'En stock en ce moment ! Porsche 911 Carrera 2.7',
      'Nous avons réalisé un polissage complet sur cette',
      'Nettoyage complet intérieur et extérieur sur cette',
      'Un nettoyage extérieur et intérieur a été réalisé',
      'Un polissage complet a été réalisé sur cette sublime',
      'Polissage complet sur cette magnifique F8 Tributo',
      'Un polissage complet a été réalisé sur cette magnifique',
      'Étape polissage sur cette magnifique Dodge Super Bee',
      'Le polissage est une technique d’abrasion légère',
    ],
  },

  homeCta: {
    label: 'Réserver',
    line1: 'Votre voiture.',
    line2: 'Notre atelier.',
  },

  faq: {
    title: 'Vos questions, nos réponses',
    lede: 'Prix, horaires et méthode de travail. Pour tout le reste, appelez-nous au numéro ci-dessous.',
    items: [
      {
        question: 'Où se trouve RS Detailing ?',
        answer:
          'Notre atelier se trouve au 15-17 Chemin du Faubourg de Cruseilles, 1227 Carouge, dans le canton de Genève, en Suisse. Nous accueillons voitures et motos de toute la région genevoise.',
      },
      {
        question: 'Quels sont vos horaires ?',
        answer:
          'Du lundi au vendredi, de 9h00 à 17h00. Nous sommes fermés le samedi et le dimanche.',
      },
      {
        question: 'Combien coûte un detailing automobile à Genève chez RS Detailing ?',
        answer:
          'Nos forfaits commencent à CHF 250. Éclat Initial (lavage extérieur et intérieur) coûte de CHF 250 à 350, Avancé Prestige (avec polissage 2 passes et soin intérieur) de CHF 2’000 à 2’500, et Élégance Absolue (polissage 3 passes et protection céramique) de CHF 3’800 à 5’000. Le prix dépend du véhicule : coupé, GT et supercar ; berline, break et petit SUV ; ou monospace et grand SUV.',
      },
      {
        question: 'Combien de temps dure une protection céramique ?',
        answer:
          'Dans notre forfait Élégance Absolue, la céramique sur la carrosserie dure au moins 36 mois. La céramique sur les joints, les plastiques extérieurs, les jantes et les étriers de freins dure 12 mois. Renseignez-vous à l’atelier sur les conditions.',
      },
      {
        question: 'Quelle est la différence entre polissage et lustrage ?',
        answer:
          'Le polissage élimine les micro-rayures et rend sa clarté à la peinture : notre polissage 3 passes supprime environ 90 % des micro-rayures. Le lustrage est plus léger : il élimine les tourbillons et les hologrammes pour raviver la brillance, mais corrige très peu les micro-rayures.',
      },
      {
        question: 'Faites-vous le detailing des motos ?',
        answer:
          'Oui. Le detailing moto coûte entre CHF 80 et CHF 150 et comprend un lavage extérieur de précision et une finition protectrice à la cire.',
      },
      {
        question: 'Réparez-vous les intérieurs de voiture et les selles de moto ?',
        answer:
          'Oui. Notre service de garnissage et sellerie rénove les sièges, nettoie les tissus en profondeur et restaure les panneaux de porte et les tableaux de bord. La réparation d’une selle de moto commence à CHF 120, et une selle BMW GS biplace sur mesure à CHF 800.',
      },
      {
        question: 'Comment prendre rendez-vous ?',
        answer:
          'Appelez le +41 78 266 69 66 ou le +41 22 344 00 94, écrivez à info@rsdetailing.ch ou envoyez le formulaire de notre site. Décrivez-nous votre véhicule et nous vous répondrons avec un devis.',
      },
    ],
  },

  contactSection: {
    kicker: 'Contact',
    title: 'Prendre rendez-vous',
    lede: 'Parlez-nous de votre véhicule et de ce que vous souhaitez. Nous revenons vers vous avec un devis.',
    workshop: 'Atelier',
    phone: 'Téléphone',
    email: 'E-mail',
    hours: 'Horaires',
    stepsShort: ['Véhicule', 'Services', 'Date', 'Coordonnées'],
    next: 'Suivant',
    back: 'Retour',
    summary: 'Votre demande',
    summaryEmpty: 'Vos choix s’affichent ici au fil du formulaire.',
    stepVehicle: 'Votre véhicule',
    motorcycle: 'Moto',
    stepServices: 'Que souhaitez-vous ?',
    servicesHint: 'Un forfait, des services en plus, ou les deux. Vous hésitez ? Passez cette étape.',
    packages: 'Forfaits',
    services: 'Services',
    stepWhen: 'Quand vous arrange-t-il ?',
    date: 'Jour souhaité',
    weekendNote:
      'Nous sommes fermés le week-end : nous vous proposerons le jour ouvrable le plus proche.',
    slot: 'Moment de la journée',
    slots: ['Peu importe', 'Matin', 'Après-midi'],
    stepYou: 'Vos coordonnées',
    name: 'Nom',
    model: 'Marque et modèle',
    vehiclePlaceholder: 'p. ex. Porsche 911 Carrera 4S',
    optional: 'facultatif',
    message: 'Message',
    estimate: 'Prix indicatif',
    onQuote: 'Sur devis',
    estimateNote:
      'Selon notre liste de prix. Nous confirmons le prix par un devis après avoir vu votre véhicule.',
    send: 'Envoyer la demande',
    invalid: 'Indiquez votre nom et un e-mail valide pour que nous puissions vous répondre.',
    sending: 'Envoi de votre demande…',
    sent: 'Merci\u00a0! Votre demande a bien été envoyée. Nous vous répondons rapidement, en général sous un jour ouvrable.',
    mailOpened: (phone: string, email: string) =>
      `Votre messagerie s’est ouverte avec votre demande : il ne reste qu’à envoyer. Rien ne s’est ouvert ? Appelez le ${phone} ou écrivez à ${email}.`,
    mailSubject: (name: string) => `Demande de rendez-vous de ${name}`,
    mailIntro: 'Bonjour RS Detailing, je souhaite prendre rendez-vous.',
  },

  map: {
    title: (address: string) => `Carte : RS Detailing, ${address}`,
    explore: 'Cliquez pour explorer la carte',
    kicker: 'L’atelier',
    directions: 'Itinéraire',
    call: 'Appeler',
    openUntil: (h: number) => `Ouvert · jusqu’à ${h}h00`,
    opensToday: (h: number) => `Fermé · ouvre aujourd’hui à ${h}h00`,
    opensOn: (day: string, h: number) => `Fermé · ouvre ${day} à ${h}h00`,
    tomorrow: 'demain',
    days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  },

  contactPage: {
    title: 'Contact',
    lede: 'Prenez rendez-vous dans notre atelier de Carouge. Appelez-nous, écrivez-nous ou envoyez le formulaire : nous revenons vers vous avec un devis.',
    formKicker: 'Écrivez-nous',
  },

  notFound: {
    crumb: 'Page introuvable',
    title: 'Mauvais virage',
    lede: 'Cette page n’existe pas. Découvrez l’un de nos services ou revenez à l’accueil.',
    back: 'Retour à l’accueil',
    contact: 'Nous contacter',
  },

  seo: {
    homeTitle: 'Detailing à Genève · Polissage & Céramique · RS Detailing',
    homeDescription:
      'Atelier de detailing auto et moto à Carouge, Genève : polissage, traitement céramique, soin intérieur et carrosserie. Forfaits dès CHF 250.',
    contactTitle: 'Contact & accès · RS Detailing Carouge, Genève',
    contactDescription: (phone: string, email: string) =>
      `Réservez votre detailing à Carouge, Genève : appelez le ${phone} ou écrivez à ${email}. Ouvert du lundi au vendredi, 9h00–17h00.`,
    notFoundTitle: 'Page introuvable · RS Detailing',
    notFoundDescription: 'Cette page n’existe pas.',
    imageAlt: 'RS Detailing : detailing automobile à Genève',
    business:
      'Atelier de detailing auto et moto à Carouge, Genève : polissage, protection céramique, detailing intérieur et extérieur, garnissage et carrosserie.',
    catalog: 'Forfaits detailing',
    areaCanton: 'Canton de Genève',
  },
};
