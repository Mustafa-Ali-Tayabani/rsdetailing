import { SERVICE_ICONS as I } from '../../data/service-icons';
import { ServiceText } from '../../models/service.model';

/**
 * French service pages, in the same order as the English ones. The slugs are the
 * ones the previous rsdetailing.ch used (/service/polissage/ → /polissage).
 */
export const SERVICES_FR: readonly ServiceText[] = [
  {
    id: 'polishing',
    slug: 'polissage',
    name: 'Polissage',
    menuBlurb: 'Véhicule micro-rayé, à l’aspect altéré au soleil.',
    cardBlurb: 'Votre véhicule est micro-rayé et son aspect s’altère au soleil.',
    marquee: 'Polissage',
    metaTitle: 'Polissage voiture à Genève · Micro-rayures · RS Detailing',
    metaDescription:
      'Polissage carrosserie à Carouge, Genève : jusqu’à 3 passes éliminent environ 90 % des micro-rayures et rendent sa clarté au vernis. Polissage des phares.',
    intro:
      'Notre service de polissage va au-delà de la simple esthétique pour offrir à votre véhicule une véritable transformation. Chez RS DETAILING, nous comprenons l’importance de restaurer et d’améliorer la brillance du vernis (ou de la peinture pour les véhicules anciens) de votre voiture. Découvrez comment notre expertise peut révéler la brillance cachée de votre véhicule tout en éliminant les imperfections, pour une apparence qui fait tourner les têtes.',
    stepsTitle: 'Notre service de polissage à Genève',
    steps: [
      {
        icon: I.scratches,
        optional: false,
        title: 'Élimination des micro-rayures',
        text: 'Notre équipe qualifiée excelle dans l’élimination des micro-rayures, révélant ainsi une peinture lisse et éclatante. Le polissage minutieux élimine les défauts de votre vernis (selon l’épaisseur et l’état général du vernis), laissant votre voiture avec une finition parfaite.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Restauration de la clarté de la peinture',
        text: 'Nous utilisons des techniques avancées de polissage pour restaurer votre vernis. Cela améliore fortement l’aspect esthétique de votre véhicule.',
      },
      {
        icon: I.headlight,
        optional: true,
        title: 'Polissage professionnel des phares',
        text: 'Des phares ternes peuvent affecter la visibilité et l’apparence générale de votre voiture. Notre service de polissage professionnel des phares élimine l’opacité, améliorant la sécurité et l’esthétique de votre véhicule.',
      },
    ],
    benefits: [
      {
        title: 'Restauration éclatante',
        text: 'Notre service à Genève révèle la beauté cachée de votre véhicule en éliminant efficacement les micro-rayures et en restaurant la clarté de la peinture. Votre voiture retrouve un éclat durable, lui conférant une apparence radieuse qui ne manquera pas de captiver.',
      },
      {
        title: 'Éclairage impeccable (en option)',
        text: 'Notre service de polissage inclut également le traitement professionnel des phares, améliorant la clarté optique et la visibilité nocturne. Cette mesure de sécurité essentielle garantit une conduite plus sûre, en plus d’ajouter une touche esthétique à l’ensemble de votre véhicule.',
      },
    ],
    bookTitle: 'Réservez votre polissage',
  },
  {
    id: 'ceramic',
    slug: 'ceramique',
    name: 'Céramique',
    menuBlurb: 'Nos différentes protections céramique.',
    cardBlurb: 'Retrouvez ici nos différentes protections céramique.',
    marquee: 'Céramique',
    metaTitle: 'Traitement céramique à Genève · Protection · RS Detailing',
    metaDescription:
      'Traitement céramique à Carouge, Genève : deux couches protectrices, brillance hydrophobe et au moins 36 mois sur la carrosserie. Intérieur en option.',
    intro:
      'Notre service de céramique automobile va au-delà de l’aspect esthétique pour offrir une protection durable à votre véhicule. Chez RS DETAILING, nous comprenons l’importance de préserver la beauté de votre voiture tout en la protégeant des agressions extérieures. Découvrez comment notre traitement céramique de pointe peut sublimer votre véhicule en une véritable œuvre d’art, résistante aux éléments et éclatante comme jamais.',
    stepsTitle: 'Notre traitement céramique à Genève',
    steps: [
      {
        icon: I.shield,
        optional: false,
        title: 'Protection avancée de la carrosserie',
        text: 'Notre équipe de professionnels qualifiés applique deux couches de céramique hautement protectrice sur la carrosserie de votre voiture. Cette barrière totalement transparente offre une protection exceptionnelle contre les futures erreurs de lavage, les taches d’eau, les fientes d’oiseaux, les UV et les autres contaminants environnementaux.',
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Éclat durable',
        text: 'La céramique crée une surface hydrophobe qui permet non seulement à l’eau de vraiment déperler, mais offre également un éclat durable. Votre voiture conserve sa brillance d’origine plus longtemps, ce qui facilite grandement l’entretien régulier.',
      },
      {
        icon: I.seat,
        optional: true,
        title: 'Protection intérieure',
        text: 'Notre traitement céramique ne se limite pas à la carrosserie. Nous protégeons également l’intérieur de votre voiture, y compris les surfaces en cuir, les plastiques et les tissus, pour une résistance accrue aux taches et à l’usure quotidienne.',
      },
    ],
    benefits: [
      {
        title: 'Protection avancée',
        text: 'Notre traitement offre une protection exceptionnelle à la carrosserie de votre véhicule. Grâce à une barrière transparente hautement résistante, votre voiture est protégée contre les futures erreurs de lavage, les taches d’eau, les fientes d’oiseaux, les UV et les autres contaminants environnementaux. Sa brillance est maintenue et la valeur de votre investissement automobile préservée.',
      },
      {
        title: 'Éclat et durabilité',
        text: 'La céramique crée une surface hydrophobe qui repousse l’eau, facilite le nettoyage et limite l’adhérence des contaminants. Votre voiture conserve son éclat d’origine plus longtemps, ce qui réduit la fréquence des lavages et facilite l’entretien. Résultat : une peinture plus durable et une esthétique qui résiste au temps.',
      },
      {
        title: 'Protection renforcée (en option)',
        text: 'Notre traitement étend sa protection à l’intérieur de votre véhicule, offrant une défense accrue contre les taches et l’usure quotidienne. Cette personnalisation ciblée assure un intérieur durable, préservant la qualité et l’apparence de chaque détail de votre voiture, pour une expérience de conduite incomparable. Ajoutez une touche de luxe grâce à notre expertise.',
      },
    ],
    bookTitle: 'Réservez votre céramique',
  },
  {
    id: 'detailing',
    slug: 'detailing',
    name: 'Detailing',
    menuBlurb: 'Lavage intérieur et extérieur.',
    cardBlurb: 'Retrouvez ici nos prestations de lavage intérieur et extérieur.',
    marquee: 'Detailing',
    metaTitle: 'Detailing voiture à Genève · Lavage intérieur · RS Detailing',
    metaDescription:
      'Detailing automobile à Carouge, Genève : lavage extérieur de précision, nettoyage intérieur approfondi et finition à la cire. Forfaits dès CHF 250.',
    intro:
      'Notre service de detailing à Genève va au-delà du simple nettoyage pour offrir à votre véhicule une expérience de valeting sans pareille. Chez RS DETAILING, nous comprenons l’importance de préserver la beauté de votre voiture, et c’est pourquoi notre équipe dévouée utilise des techniques de lavage avancées et des produits de haute qualité pour garantir des résultats éblouissants.',
    stepsTitle: 'Nos services de detailing à Genève',
    steps: [
      {
        icon: I.drop,
        optional: false,
        title: 'Lavage extérieur de précision',
        text: 'Notre équipe expérimentée assure un lavage extérieur minutieux, éliminant la saleté, la poussière et les contaminants pour révéler la brillance originale de votre voiture.',
      },
      {
        icon: I.seat,
        optional: false,
        title: 'Nettoyage intérieur approfondi',
        text: 'Nous prenons soin de chaque détail à l’intérieur de votre véhicule, du dépoussiérage des surfaces au shampoing des textiles (en option), pour vous offrir un habitacle impeccable.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Protection et finition',
        text: 'Après le lavage, nous appliquons une cire éphémère afin de préserver notre travail pendant quelques jours.',
      },
    ],
    benefits: [
      {
        title: 'Intérieur immaculé',
        text: 'Notre approche garantit un habitacle impeccable. Des surfaces dépoussiérées aux tapis aspirés et nettoyés, votre voiture bénéficie d’une propreté exceptionnelle. Cela crée un environnement plus sain qui procure un réel plaisir de conduite au quotidien.',
      },
      {
        title: 'Gain de temps et d’effort',
        text: 'Notre équipe prend en charge tout le processus : vous vaquez à vos occupations pendant que nous nettoyons votre voiture. Avec des résultats rapides et efficaces, vous reprenez la route avec une voiture étincelante en un rien de temps.',
      },
    ],
    bookTitle: 'Réservez votre detailing',
  },
  {
    id: 'lustrage',
    slug: 'lustrage',
    name: 'Lustrage',
    menuBlurb: 'Redonnez de l’éclat à votre véhicule.',
    cardBlurb: 'Vous souhaitez redonner de l’éclat à votre véhicule.',
    marquee: 'Lustrage',
    metaTitle: 'Lustrage voiture à Genève · Hologrammes · RS Detailing',
    metaDescription:
      'Lustrage à Carouge, Genève : nous éliminons tourbillons et hologrammes pour rendre au vernis sa brillance et sa profondeur. Plus léger qu’un polissage complet.',
    intro:
      'Pour redonner à votre véhicule l’éclat d’antan. Chez RS DETAILING, nous comprenons l’importance de révéler l’éclat d’origine de votre voiture tout en éliminant les imperfections. Découvrez comment notre expertise en lustrage peut redonner à votre véhicule une finition lisse et brillante, qui laisse une impression durable.',
    stepsTitle: 'Notre service de lustrage à Genève',
    steps: [
      {
        icon: I.sparkle,
        optional: false,
        title: 'Élimination des hologrammes (brûlure de surface du vernis)',
        text: 'Notre équipe hautement qualifiée excelle dans l’élimination méticuleuse des tourbillons et des hologrammes, révélant ainsi l’éclat du vernis (effet glossy). Attention : correction très faible des micro-rayures.',
      },
      {
        icon: I.headlight,
        optional: false,
        title: 'Amélioration de la clarté de la peinture',
        text: 'Grâce à des techniques de lustrage avancées, nous améliorons la clarté de la peinture, offrant une brillance accrue et une profondeur visuelle à votre véhicule.',
      },
    ],
    benefits: [
      {
        title: 'Finition éclatante',
        text: 'Notre service élimine les tourbillons et les hologrammes, révélant l’éclat du vernis (effet glossy). Votre voiture retrouve son éclat d’origine, avec une finition irréprochable. Chaque détail est sublimé, pour une allure véritablement exceptionnelle.',
      },
      {
        title: 'Éclat durable',
        text: 'Grâce à des techniques avancées et à des produits de qualité, notre service garantit un éclat qui dure dans le temps. Votre voiture conserve sa brillance pendant une période prolongée, pour une apparence sans égale.',
      },
    ],
    bookTitle: 'Réservez votre lustrage',
  },
  {
    id: 'upholstery',
    slug: 'garnissage',
    name: 'Garnissage et sellerie',
    menuBlurb: 'Votre intérieur est dégradé ou abîmé ?',
    cardBlurb: 'L’aspect de votre intérieur est dégradé ou abîmé ?',
    marquee: 'Garnissage',
    metaTitle: 'Garnissage et sellerie auto à Genève · RS Detailing',
    metaDescription:
      'Garnissage et sellerie automobile à Carouge, Genève : réfection des sièges, nettoyage en profondeur, intérieur sur mesure, panneaux de porte et tableau de bord.',
    intro:
      'Nous sommes fiers de vous offrir des services de garnissage exceptionnels pour sublimer l’intérieur de votre véhicule. Chez RS DETAILING, nous savons que l’intérieur de votre voiture est tout aussi important que son extérieur. C’est pourquoi nous avons développé un service de garnissage de première classe, pour une expérience de conduite confortable.',
    stepsTitle: 'Nos services de garnissage à Genève',
    steps: [
      {
        icon: I.seat,
        optional: false,
        title: 'Réfection des sièges',
        text: 'Redonnez une nouvelle vie à vos sièges avec notre service de réfection spécialisé. Que ce soit pour réparer des déchirures, remplacer des revêtements usés ou moderniser le design, nous transformons vos sièges et leur redonnons un aspect neuf.',
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Nettoyage en profondeur',
        text: 'Notre équipe utilise des techniques avancées de nettoyage en profondeur pour éliminer les taches, les odeurs et les saletés incrustées dans les tissus et les revêtements.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Personnalisation de l’intérieur',
        text: 'Exprimez votre style avec notre service de personnalisation de l’intérieur. Choisissez parmi une gamme de matériaux de qualité supérieure, de couleurs et de motifs pour créer un intérieur qui reflète votre goût.',
      },
      {
        icon: I.wrench,
        optional: false,
        title: 'Restauration des panneaux de porte et du tableau de bord',
        text: 'Nous redonnons vie à l’intérieur en restaurant les panneaux de porte et le tableau de bord. Notre équipe travaille avec précision pour éliminer les éraflures, les fissures et les imperfections, pour un intérieur élégant et harmonieux.',
      },
    ],
    benefits: [
      {
        title: 'Expertise',
        text: 'Avec RS DETAILING, bénéficiez d’une expertise de garnissage inégalée. Notre équipe qualifiée excelle dans la rénovation minutieuse des sièges, le nettoyage approfondi et la personnalisation intérieure, pour un habitacle revitalisé et luxueux.',
      },
      {
        title: 'Durabilité',
        text: 'Nous utilisons des matériaux de haute qualité, choisis pour leur durabilité et leur résistance à l’usure quotidienne. Nous nous assurons que les nouvelles garnitures résistent aux éléments, pour une longévité accrue de l’intérieur de votre voiture.',
      },
      {
        title: 'Confort personnalisé',
        text: 'Que vous recherchiez un nouveau revêtement de siège, des matériaux plus luxueux ou une personnalisation unique, nous vous proposons un large choix pour créer un habitacle qui correspond parfaitement à votre style et offre un confort personnalisé à chaque trajet.',
      },
    ],
    bookTitle: 'Réservez votre garnissage',
  },
  {
    id: 'motorcycle',
    slug: 'detailing-moto',
    name: 'Detailing moto',
    menuBlurb: 'Prix entre 80.- et 150.-',
    cardBlurb: 'Lavage de précision et finition à la cire. Prix entre 80.- et 150.-',
    marquee: 'Moto',
    metaTitle: 'Detailing moto à Genève · CHF 80–150 · RS Detailing',
    metaDescription:
      'Detailing moto à Carouge, Genève, de CHF 80 à 150 : lavage extérieur de précision, chromes polis et finition protectrice à la cire.',
    intro:
      'Notre service de detailing à Genève va au-delà du simple nettoyage pour offrir à votre moto une expérience sans pareille. Chez RS DETAILING, nous comprenons l’importance de préserver la beauté de votre moto, et c’est pourquoi notre équipe dévouée utilise des techniques de lavage avancées et des produits de haute qualité pour garantir des résultats éblouissants.',
    stepsTitle: 'Nos services de detailing moto à Genève',
    steps: [
      {
        icon: I.drop,
        optional: false,
        title: 'Lavage extérieur de précision',
        text: 'Notre équipe expérimentée assure un lavage extérieur minutieux, éliminant la saleté, la poussière et les contaminants pour révéler la brillance originale de votre moto.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Protection et finition',
        text: 'Après le lavage, nous appliquons une cire éphémère afin de préserver notre travail pendant quelques jours.',
      },
    ],
    benefits: [
      {
        title: 'Une moto immaculée',
        text: 'Notre approche assure une moto impeccable. Des surfaces dépoussiérées aux chromes polis, votre deux-roues bénéficie d’une propreté exceptionnelle, pour un plaisir de conduite renouvelé à chaque trajet et à chaque virage.',
      },
      {
        title: 'Gain de temps et d’effort',
        text: 'Notre équipe prend en charge tout le processus : vous vaquez à vos occupations pendant que nous prenons soin de votre moto. Avec des résultats rapides et efficaces, vous reprenez la route avec une moto étincelante en un rien de temps.',
      },
    ],
    bookTitle: 'Réservez le detailing de votre moto',
  },
  {
    id: 'body',
    slug: 'carrosserie',
    name: 'Carrosserie',
    menuBlurb: 'Tôlerie et peinture.',
    cardBlurb: 'Retrouvez ici nos prestations de tôlerie et de peinture.',
    marquee: 'Carrosserie',
    metaTitle: 'Carrosserie et débosselage à Genève · RS Detailing',
    metaDescription:
      'Carrosserie à Carouge, Genève : réparation des impacts et rayures, débosselage sans peinture, restauration de la peinture, polissage et lustrage.',
    intro:
      'Votre voiture mérite le meilleur traitement, et c’est exactement ce que nous offrons chez RS DETAILING. En tant que passionnés d’esthétique automobile, nous comprenons l’importance de préserver l’apparence de votre véhicule, et notre service de carrosserie à Genève est conçu pour atteindre cet objectif avec excellence.',
    stepsTitle: 'Nos services de carrosserie à Genève',
    steps: [
      {
        icon: I.wrench,
        optional: false,
        title: 'Réparation des impacts et des rayures',
        text: 'Même les conducteurs les plus prudents rencontrent parfois des imperfections sur la route. Notre équipe qualifiée excelle dans la réparation des impacts et des rayures, redonnant à votre véhicule son éclat d’origine.',
      },
      {
        icon: I.shield,
        optional: false,
        title: 'Débosselage sans peinture (DSP)',
        text: 'Optez pour une solution écologique et économique pour éliminer les bosses sans endommager la peinture. Notre technique de débosselage sans peinture est réalisée par des professionnels certifiés, pour des résultats impeccables.',
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Restauration de la peinture',
        text: 'Offrez à votre voiture une seconde jeunesse avec notre service de restauration de la peinture. Nous utilisons des produits de haute qualité pour éliminer les défauts mineurs, rétablir la brillance et protéger la peinture contre les agressions extérieures.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Polissage et lustrage',
        text: 'Pour une finition ultime, notre équipe maîtrise l’art du polissage et du lustrage. En éliminant les micro-rayures et en améliorant la clarté de la peinture, nous vous garantissons une apparence éblouissante qui fait tourner les têtes.',
      },
    ],
    benefits: [
      {
        title: 'Expertise',
        text: 'Une rénovation de carrosserie réalisée par des professionnels qualifiés. Notre équipe excelle dans la réparation minutieuse des impacts, l’élimination des rayures et la restauration de la peinture, pour une voiture rajeunie et éclatante.',
      },
      {
        title: 'Durabilité et protection',
        text: 'Grâce à des technologies avancées et à des produits de haute qualité, nous vous aidons à préserver durablement votre carrosserie contre les petites agressions extérieures, et ainsi son éclat et sa valeur au fil du temps.',
      },
      {
        title: 'Personnalisation',
        text: 'Que vous recherchiez une restauration de peinture, un débosselage sans peinture ou un polissage sur mesure, notre approche individualisée garantit des résultats qui dépassent vos attentes et reflètent votre style.',
      },
    ],
    bookTitle: 'Réservez votre carrosserie',
  },
];
