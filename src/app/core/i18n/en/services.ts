import { SERVICE_ICONS as I } from '../../data/service-icons';
import { ServiceText } from '../../models/service.model';

/** English service pages, in display order. */
export const SERVICES_EN: readonly ServiceText[] = [
  {
    id: 'polishing',
    slug: 'polishing',
    name: 'Polishing',
    menuBlurb: 'Vehicle is micro-scratched, altering appearance in the sun.',
    cardBlurb: 'Vehicle is micro-scratched, altering appearance in the sun.',
    marquee: 'Polishing',
    metaTitle: 'Car Polishing in Geneva · Paint Correction · RS Detailing',
    metaDescription:
      'Paint polishing in Carouge, Geneva: up to 3 passes remove about 90% of micro-scratches and restore paint clarity. Headlight polishing available.',
    intro:
      "Our service goes beyond simple aesthetics to offer your vehicle a real transformation. At RS DETAILING, we understand the importance of restoring and improving the shine of your car's varnish (or paint for older vehicles). Discover how our expertise can reveal your vehicle's hidden shine while eliminating imperfections, for a look that turns heads.",
    stepsTitle: 'Our polishing service in Geneva',
    steps: [
      {
        icon: I.scratches,
        optional: false,
        title: 'Removal of micro-scratches',
        text: 'Our skilled team excels at removing micro-scratches, revealing smooth, vibrant paint. Careful polishing removes defects in your varnish (depending on thickness and general condition of the varnish), leaving your car with a perfect finish.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Restoring paint clarity',
        text: 'We use advanced polishing techniques to restore your polish. This greatly increases the aesthetic appearance of your vehicle.',
      },
      {
        icon: I.headlight,
        optional: true,
        title: 'Professional headlight polishing',
        text: 'Dull headlights can affect the visibility and overall appearance of your car. Our professional headlight polishing service eliminates haze, improving the safety and aesthetics of your vehicle.',
      },
    ],
    benefits: [
      {
        title: 'Brilliant restoration',
        text: 'Our service in Geneva reveals the hidden beauty of your vehicle by effectively removing micro-scratches and restoring paint clarity. Your car regains a lasting shine, giving it a radiant appearance that is sure to captivate.',
      },
      {
        title: 'Impeccable lighting (optional)',
        text: 'Our polishing service also includes professional headlight treatment, improving optical clarity and nighttime visibility. This essential safety measure ensures safer driving in addition to adding an aesthetic touch to your entire vehicle.',
      },
    ],
    bookTitle: 'Book your polishing',
  },
  {
    id: 'ceramic',
    slug: 'ceramic',
    name: 'Ceramic',
    menuBlurb: 'Find our different ceramic protections here.',
    cardBlurb: 'Find our different ceramic protections here.',
    marquee: 'Ceramic',
    metaTitle: 'Ceramic Coating in Geneva · Paint Protection · RS Detailing',
    metaDescription:
      'Ceramic coating in Carouge, Geneva: two protective coats, hydrophobic gloss and at least 36 months on the bodywork. Interior protection optional.',
    intro:
      'Our automotive ceramic service goes beyond aesthetics to provide lasting protection for your vehicle. At RS DETAILING, we understand the importance of preserving the beauty of your car while protecting it from external aggressions. Discover how our cutting-edge ceramic treatment can transform your vehicle into a true work of art, resistant to the elements and sparkling like never before.',
    stepsTitle: 'Our ceramic treatment in Geneva',
    steps: [
      {
        icon: I.shield,
        optional: false,
        title: 'Advanced body protection',
        text: "Our team of qualified professionals applies two coats of highly protective ceramic to your car's bodywork. This completely transparent barrier provides exceptional protection against future wash errors, water stains, bird droppings, UV and other environmental contaminants, ensuring peace of mind for a short period of time.",
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Long-lasting shine',
        text: 'Ceramic creates a hydrophobic surface that not only allows water to truly bead up, but also provides a long-lasting shine. Your car retains its original shine for longer, making regular maintenance much easier.',
      },
      {
        icon: I.seat,
        optional: true,
        title: 'Interior protection',
        text: "Our ceramic treatment is not limited to the bodywork. We also protect your car's interior, including leather surfaces, plastics and fabrics, ensuring increased resistance to stains and daily wear and tear.",
      },
    ],
    benefits: [
      {
        title: 'Advanced protection',
        text: "Our treatment provides exceptional protection for your vehicle's bodywork. By creating a highly resistant transparent barrier, your car is protected against future washing errors, water spots, bird droppings, UV rays and other environmental contaminants. This ensures a maintained shine and preserves the value of your automotive investment.",
      },
      {
        title: 'Shine and durability',
        text: 'Ceramic creates a hydrophobic surface that repels water, making cleaning easier and minimizing the adhesion of contaminants. Your car retains its original shine for longer, reducing the frequency of washing and facilitating regular maintenance to maintain a vibrant appearance. This translates into increased paint durability and aesthetics that last over time.',
      },
      {
        title: 'Reinforced protection (optional)',
        text: 'Our treatment extends its protection to the interior of your vehicle, providing increased defense against stains and daily wear and tear. This targeted customization ensures a long-lasting interior, preserving the quality and appearance of every detail of your car, for an incomparable driving experience. Add a touch of luxury with our expertise.',
      },
    ],
    bookTitle: 'Book your ceramic',
  },
  {
    id: 'detailing',
    slug: 'detailing',
    name: 'Detailing',
    menuBlurb: 'Interior and exterior washing services.',
    cardBlurb: 'Find our interior and exterior washing services here.',
    marquee: 'Detailing',
    metaTitle: 'Car Detailing & Valeting in Geneva · RS Detailing',
    metaDescription:
      'Interior and exterior car detailing in Carouge, Geneva: precision hand wash, deep interior cleaning and a wax finish. Packages from CHF 250.',
    intro:
      "Our detailing service in Geneva goes beyond simple cleaning to offer your vehicle an unparalleled valeting experience. At RS DETAILING, we understand the importance of preserving the beauty of your car, and that's why our dedicated team uses advanced washing techniques and high-quality products to ensure dazzling results.",
    stepsTitle: 'Our Detailing services in Geneva',
    steps: [
      {
        icon: I.drop,
        optional: false,
        title: 'Exterior precision washing',
        text: "Our experienced team provides a thorough exterior wash, removing dirt, dust and contaminants to reveal your car's original shine.",
      },
      {
        icon: I.seat,
        optional: false,
        title: 'Thorough interior cleaning',
        text: 'We take care of every detail inside your vehicle, from dusting surfaces to shampooing textiles (optional) to offer you an impeccable interior.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Protection and finishing',
        text: 'After washing, we apply an ephemeral wax to maintain our work for a few days.',
      },
    ],
    benefits: [
      {
        title: 'Immaculate Interior',
        text: 'Our approach ensures a spotless interior. From dusted surfaces to vacuumed and cleaned carpets, your car benefits from exceptional cleanliness. This creates a healthier environment that provides real driving pleasure, improving your daily driving experience.',
      },
      {
        title: 'Saving time and effort',
        text: 'Our team takes care of the entire process, so you can go about your business while we clean your car. With fast, effective results, you can be back on the road with a sparkling car in no time.',
      },
    ],
    bookTitle: 'Book your detailing',
  },
  {
    id: 'lustrage',
    slug: 'lustrage',
    name: 'Lustrage',
    menuBlurb: 'You want to restore shine to your vehicle.',
    cardBlurb: 'You want to restore shine to your vehicle.',
    marquee: 'Lustrage',
    metaTitle: 'Lustrage in Geneva · Swirl & Hologram Removal · RS Detailing',
    metaDescription:
      'Lustrage in Carouge, Geneva: we remove swirls and holograms to bring back your paint’s gloss and depth. A lighter alternative to full polishing.',
    intro:
      "To restore your vehicle to its former glory. At RS DETAILING, we understand the importance of revealing your car's original shine while eliminating imperfections. Explore how our polishing expertise can restore your vehicle to a smooth, shiny finish, leaving a lasting impression.",
    stepsTitle: 'Our polishing service in Geneva',
    steps: [
      {
        icon: I.sparkle,
        optional: false,
        title: 'Removal of holograms (varnish surface burn)',
        text: 'Our highly qualified team excels in the meticulous removal of swirls and holograms, revealing the shine of the polish (glossy effect). Attention: very weak correction of micro-scratches.',
      },
      {
        icon: I.headlight,
        optional: false,
        title: 'Improved paint clarity',
        text: 'Using advanced polishing techniques, we improve paint clarity, providing increased shine and visual depth to your vehicle.',
      },
    ],
    benefits: [
      {
        title: 'Brilliant finish',
        text: 'Our service eliminates swirls and holograms, revealing the shine of the varnish (glossy effect). Your car regains its original shine, with an impeccable finish. Thanks to this, every detail is sublimated, giving your vehicle a truly exceptional look.',
      },
      {
        title: 'Long-lasting shine',
        text: 'Thanks to advanced techniques and the use of quality products, our service guarantees a lasting shine over time. Your car retains its shine for a long time and ensures an unparalleled appearance.',
      },
    ],
    bookTitle: 'Book your lustrage',
  },
  {
    id: 'upholstery',
    slug: 'upholstery',
    name: 'Upholstery and saddlery',
    menuBlurb: 'Is your interior degraded or damaged?',
    cardBlurb: 'Is the appearance of your interior degraded or damaged?',
    marquee: 'Upholstery',
    metaTitle: 'Car Upholstery & Saddlery in Geneva · RS Detailing',
    metaDescription:
      'Car upholstery and saddlery in Carouge, Geneva: seat renovation, deep cleaning, custom interiors and door panel and dashboard restoration.',
    intro:
      "We are proud to offer you exceptional upholstery services to enhance the interior of your vehicle. At RS DETAILING, we understand that the interior of your car is just as crucial as its exterior. That's why we have developed a first-class upholstery service to provide you with a comfortable driving experience.",
    stepsTitle: 'Our upholstery services in Geneva',
    steps: [
      {
        icon: I.seat,
        optional: false,
        title: 'Renovation of Seats',
        text: 'Breathe new life into your seats with our specialized repair service. Whether repairing tears, replacing worn upholstery or updating the design, we are here to transform your seats and make them look like new.',
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Deep Cleaning',
        text: 'Our team uses advanced deep cleaning techniques to remove stains, odors and embedded dirt from fabrics and upholstery.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Interior customization',
        text: 'Express your style with our interior personalization service. Choose from a range of premium materials, colors and patterns to create an interior that reflects your personal taste.',
      },
      {
        icon: I.wrench,
        optional: false,
        title: 'Restoration of Door Panels and Dashboard',
        text: 'We bring the interior aesthetic back to life by restoring the door panels and dashboard. Our team works with precision to remove scratches, cracks and imperfections, creating a stylish and harmonious interior.',
      },
    ],
    benefits: [
      {
        title: 'Expert',
        text: 'With RS DETAILING, benefit from unrivalled upholstery expertise. Our skilled team excels in meticulous seat refurbishment, deep cleaning and interior customization, giving your vehicle a revitalized and luxurious interior appearance.',
      },
      {
        title: 'Sustainability',
        text: "We use high-quality materials, chosen for their durability and resistance to daily wear and tear. We ensure that the new upholstery is resistant to the elements, ensuring increased longevity of your car's interior.",
      },
      {
        title: 'Personalized comfort',
        text: "Whether you're looking for a seat cover replacement, more luxurious materials or unique customization, we provide you with a range of choices to create an interior that perfectly matches your style and provides personalized comfort on every journey.",
      },
    ],
    bookTitle: 'Book your upholstery and saddlery',
  },
  {
    id: 'motorcycle',
    slug: 'motorcycle',
    name: 'Motorcycle detailing',
    menuBlurb: 'Price between 80.- / 150.-',
    cardBlurb: 'Price between 80.- / 150.-',
    marquee: 'Motorcycle',
    metaTitle: 'Motorcycle Detailing in Geneva · CHF 80–150 · RS Detailing',
    metaDescription:
      'Motorcycle detailing in Carouge, Geneva from CHF 80 to 150: precision exterior wash, polished chrome and a protective wax finish.',
    intro:
      "Our detailing service in Geneva goes beyond simple cleaning to offer your vehicle an unparalleled experience. At RS DETAILING, we understand the importance of preserving the beauty of your motorcycle, and that's why our dedicated team uses advanced washing techniques and high-quality products to ensure dazzling results.",
    stepsTitle: 'Our Detailing services in Geneva',
    steps: [
      {
        icon: I.drop,
        optional: false,
        title: 'Exterior precision washing',
        text: "Our experienced team ensures a thorough exterior wash, removing dirt, dust and contaminants to reveal your motorcycle's original shine.",
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Protection and finishing',
        text: 'After washing, we apply an ephemeral wax to maintain our work for a few days.',
      },
    ],
    benefits: [
      {
        title: 'A spotless motorcycle',
        text: 'Our approach ensures a spotless motorcycle. From dust-free surfaces to polished chrome, your two-wheeler is left exceptionally clean. This creates a more enjoyable environment and enhances your riding experience on every ride, adding an extra touch of fun to every turn.',
      },
      {
        title: 'Saving time and effort',
        text: 'Our team takes care of the entire process, so you can go about your business while we take care of your motorcycle. With fast, effective results, you can be back on the road with a sparkling motorcycle in no time.',
      },
    ],
    bookTitle: 'Book your motorcycle detailing',
  },
  {
    id: 'body',
    slug: 'body',
    name: 'Body',
    menuBlurb: 'Sheet metal and painting services.',
    cardBlurb: 'Find our sheet metal/painting services here.',
    marquee: 'Body',
    metaTitle: 'Bodywork & Dent Repair in Geneva · RS Detailing',
    metaDescription:
      'Bodywork in Carouge, Geneva: scratch and impact repair, paintless dent removal, paint restoration, polishing and buffing.',
    intro:
      "Your car deserves the best treatment, and that's exactly what we offer here at RS DETAILING. As automotive detailing enthusiasts, we understand the importance of preserving the appearance of your vehicle, and our bodywork service in Geneva is designed to achieve this goal with excellence.",
    stepsTitle: 'Our bodywork services in Geneva',
    steps: [
      {
        icon: I.wrench,
        optional: false,
        title: 'Repair of impacts and scratches',
        text: 'We understand that even the most careful drivers can sometimes encounter imperfections on the road. Our qualified team excels at expertly repairing dents and scratches, restoring your vehicle to its original shine.',
      },
      {
        icon: I.shield,
        optional: false,
        title: 'Paintless Dent Removal (PSD)',
        text: 'Opt for an ecological and economical solution to remove dents without damaging the paint. Our paintless dent removal technique is carried out by certified professionals, ensuring impeccable results.',
      },
      {
        icon: I.drop,
        optional: false,
        title: 'Painting restoration',
        text: 'Give your car a second lease of life with our paint restoration service. We use high quality products to eliminate minor defects, restore shine and protect the paint against external aggressions.',
      },
      {
        icon: I.sparkle,
        optional: false,
        title: 'Polishing and buffing',
        text: 'For the ultimate finish, our team has mastered the art of polishing and buffing. By eliminating micro-scratches and improving paint clarity, we guarantee a dazzling appearance that turns heads.',
      },
    ],
    benefits: [
      {
        title: 'Expert',
        text: 'Bodywork restoration carried out by qualified professionals. Our team excels in meticulous impact repair, scratch removal and paint restoration, ensuring your car has a rejuvenated and vibrant appearance.',
      },
      {
        title: 'Durability and Protection',
        text: 'Thanks to the use of advanced technologies and high-quality products, we can help you preserve your bodywork durably against minor external aggressions, thus preserving its shine and value over time.',
      },
      {
        title: 'Personalization',
        text: "Whether you're looking for paint restoration, paintless dent repair, or custom polishing, our individualized approach ensures results that exceed your expectations and reflect your personal style.",
      },
    ],
    bookTitle: 'Book your bodywork',
  },
];
