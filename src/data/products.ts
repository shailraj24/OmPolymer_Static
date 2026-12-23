export interface DetailedFeature {
  title: string;
  description: string;
}

export interface ProductClosingSection {
  heading: string;
  paragraphs: string[];
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Twines' | 'Ropes' | 'Tarpaulins';
  polymerType: 'Polyethylene (PE / HDPE)' | 'Polypropylene (PP)' | 'Polypropylene Multifilament' | 'Polyester';
  seoHeadline: string;
  seoSubtitle: string;
  shortDescription: string;
  fullDescription: string;
  fullDescriptionParagraphs: string[];
  detailedFeatures: DetailedFeature[];
  whyChooseTitle: string;
  whyChoosePoints: string[];
  closingSection: ProductClosingSection;
  exportDetails: { label: string; value: string }[];
  faqs: ProductFaq[];
  highlights: string[];
  sectorSummary: string;
  packingSummary: string;
  materialInfo: string;
  keyFeatures: string[];
  benefits: string[];
  applications: string[];
  commercialUses: string[];
  technicalSpecs: { label: string; value: string }[];
  availableColors: string[];
  image: string;
  gallery?: string[];
  alt: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'pe-fishing-twine',
    name: 'PE Fishing Twine',
    category: 'Twines',
    polymerType: 'Polyethylene (PE / HDPE)',
    seoHeadline: 'PE Fishing Twine Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'High-Performance Polyethylene Fishing Twine for Fishing Nets, Aquaculture, Fish Farming & Marine Applications.',
    shortDescription: 'High-performance polyethylene fishing twine available in 12 Ply to 120 Ply for fishing nets, cages, aquaculture, and marine use.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable PE Fishing Twine Manufacturer and Exporter in India, offering quality polyethylene twine designed to meet the requirements of commercial fishing, fishing net manufacturing, aquaculture, and marine industries. Manufactured using quality polyethylene (PE) raw materials, our fishing twine provides excellent strength, flexibility, lightweight construction, and dependable performance across various fishing environments.',
      'Our Polyethylene Fishing Twine is engineered for consistent thickness, uniform twisting, strong knot retention, and smooth handling. Whether used for manufacturing new fishing nets, repairing existing netting systems, or developing fish cage enclosures, OM POLYMERS delivers dependable twine solutions for professional and industrial applications.',
      'With a focus on product quality, consistent manufacturing, and customer satisfaction, we aim to serve fishing net manufacturers, wholesalers, distributors, aquaculture businesses, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable PE Fishing Twine Manufacturer and Exporter in India, offering quality polyethylene twine designed to meet the requirements of commercial fishing, fishing net manufacturing, aquaculture, and marine industries. Manufactured using quality polyethylene (PE) raw materials, our fishing twine provides excellent strength, flexibility, lightweight construction, and dependable performance across various fishing environments. Our Polyethylene Fishing Twine is engineered for consistent thickness, uniform twisting, strong knot retention, and smooth handling. Whether used for manufacturing new fishing nets, repairing existing netting systems, or developing fish cage enclosures, OM POLYMERS delivers dependable twine solutions for professional and industrial applications. With a focus on product quality, consistent manufacturing, and customer satisfaction, we aim to serve fishing net manufacturers, wholesalers, distributors, aquaculture businesses, and international importers.',
    detailedFeatures: [
      {
        title: 'Superior Strength & Reliable Knot Performance',
        description: 'OM POLYMERS PE Fishing Twine is manufactured to provide excellent tensile strength and dependable knot-holding properties. Its strong construction makes it suitable for commercial fishing nets, gill nets, seine nets, and other heavy-duty netting applications.'
      },
      {
        title: 'Uniform Construction & Smooth Twisting',
        description: 'Our polyethylene twine features consistent thickness and uniform twisting, supporting easy knotting, smooth operation, and efficient handling during fishing net manufacturing, weaving, and repairing processes.'
      },
      {
        title: 'Lightweight Material with Excellent Flexibility',
        description: 'Made from polyethylene, our fishing twine offers a lightweight structure without compromising its functional strength. Its flexibility allows convenient net fabrication, transportation, deployment, and retrieval.'
      },
      {
        title: 'Water-Resistant & Marine-Suitable Material',
        description: 'PE material has excellent resistance to moisture and water absorption, making our fishing twine suitable for freshwater fishing, seawater applications, fish farming, and other aquatic environments.'
      },
      {
        title: 'UV Resistance for Outdoor Applications',
        description: 'Designed for demanding outdoor conditions, our PE fishing twine offers resistance to UV exposure. This helps support durability and performance when used in fishing and aquaculture applications exposed to sunlight.'
      },
      {
        title: 'Versatile Applications Across Fishing Industries',
        description: 'Our PE twine is suitable for producing and repairing different types of fishing nets, including gill nets, cast nets, seine nets, trawl nets, fish cage nets, and aquaculture netting systems.'
      },
      {
        title: 'Durable Performance & Cost-Effective Usage',
        description: 'The combination of strength, flexibility, and moisture resistance makes polyethylene fishing twine a practical choice for regular fishing operations. Its dependable construction helps support long-term usage and operational efficiency.'
      },
      {
        title: 'Quality Packaging & Bulk Export Supply',
        description: 'OM POLYMERS offers suitable packaging solutions for convenient storage, transportation, and distribution. PE fishing twine can be supplied in hanks, coils, and spools with moisture-proof export packaging depending on customer requirements.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Experienced focus on polyethylene products',
      'Quality PE raw material selection',
      'Consistent thickness and uniform construction',
      'Excellent strength and knot performance',
      'Lightweight, flexible, and easy-to-handle twine',
      'Suitable for marine and freshwater applications',
      'Flexible packaging and bulk supply options',
      'Commitment to customer satisfaction and product quality'
    ],
    closingSection: {
      heading: 'Your Reliable PE Fishing Twine Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we understand the importance of strength, consistency, and durability in fishing net applications. Our objective is to provide dependable PE fishing twine solutions that support the needs of fishing net manufacturers, aquaculture operators, distributors, and international buyers.',
        'If you are looking for a dependable PE Fishing Twine Manufacturer, Polyethylene Fishing Twine Supplier, or Fishing Net Twine Exporter in India, OM POLYMERS is ready to serve your business requirements.',
        'Contact OM POLYMERS today for product details, technical specifications, bulk orders, customized requirements, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging (Hanks, Coils, or Spools)' },
      { label: 'Available Ply', value: '12 Ply to 120 Ply' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom colours, sizes, ply, packaging and labelling available' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is PE fishing twine used for?',
        answer: 'PE fishing twine is widely used for fishing nets, commercial fishing, fish farming, and aquaculture applications. It is suitable for gill nets, cast nets, seine nets, trawl nets, and net repairing requirements.'
      },
      {
        question: 'What ply options are available?',
        answer: 'OM POLYMERS manufactures PE fishing twine in 12 Ply to 120 Ply for different fishing net applications. Our polyethylene fishing twine is available for bulk orders and export requirements.'
      },
      {
        question: 'Is PE fishing twine resistant to saltwater and UV sunlight?',
        answer: 'Yes, high-density polyethylene does not absorb water and resists saltwater, moisture, and biological fouling. It is also UV-resistant for dependable performance during outdoor marine and inland use.'
      },
      {
        question: 'Can I order PE fishing twine in different colours?',
        answer: 'Yes, PE fishing twine is available in ocean blue, dark green, fluorescent yellow, bright orange, natural white, and custom colours based on your requirements. Contact us for colour availability on bulk orders.'
      },
      {
        question: 'Do you offer customized packaging for export orders?',
        answer: 'Yes, we supply PE fishing twine in hanks, coils, or spools with moisture-proof export packaging and custom labelling based on buyer requirements.'
      },
      {
        question: 'How can I request a bulk or export quotation?',
        answer: 'Share your required ply, colour, packaging format, quantity, and destination port or country via WhatsApp, Gmail, or our quote form. Our team will provide product details and FOB/CIF pricing.'
      }
    ],
    highlights: [
      '12 Ply – 120 Ply',
      '3-Strand Twisted',
      'UV & Water Resistant',
      'High Knot Strength',
      'Fishing · Aquaculture · Marine',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Fishing · Aquaculture · Marine',
    packingSummary: 'Hanks, Coils, Spools & Export Packaging',
    materialInfo: '100% virgin High-Density Polyethylene (HDPE) masterbatch with hindered amine light stabilizers (HALS) UV protection. Zero moisture absorption (0.01%), specific gravity ~0.95 (floats in water).',
    keyFeatures: [
      'High Tensile Strength for strong and durable fishing nets',
      'Smooth Twisting for easy knotting and handling',
      'Lightweight and Flexible for efficient net making',
      'Built for marine durability with moisture and abrasion resistance',
      'Suitable for Fishing Nets, Net Repairing & Aquaculture use',
      'Export Quality Packing in hanks, coils, or spools'
    ],
    benefits: [
      'Extends the operating life of commercial fishing nets, reducing replacement costs',
      'Lowers deck drag and hauling power by staying light and water-free',
      'Maintains consistent mesh dimensions under sustained sea currents',
      'Smooth hand feel allows faster net weaving and on-boat mending'
    ],
    applications: [
      'Commercial fishing net manufacturing',
      'Gill nets and cast nets',
      'Seine nets and trawl nets',
      'Fish farming and aquaculture',
      'Fish cage and fish pond netting',
      'Fishing net repairing and maintenance',
      'Marine and inland fishing applications',
      'Aquaculture enclosures and protective netting',
      'Industrial netting and general-purpose net manufacturing'
    ],
    commercialUses: [
      'Deep-sea commercial fisheries & trawler fleets',
      'Coastal artisanal fishing cooperatives',
      'Marine and inland aquaculture operators',
      'Net manufacturing and fabrication factories'
    ],
    technicalSpecs: [
      { label: 'Raw Material', value: '100% Virgin HDPE Granules' },
      { label: 'Construction', value: '3-Strand Twisted / Multi-Ply' },
      { label: 'Available Ply', value: '12 Ply to 120 Ply' },
      { label: 'Packaging', value: 'Hanks, Coils, or Spools (Export-Standard)' },
      { label: 'Buoyancy', value: 'Positive (Floats in water)' },
      { label: 'UV Resistance', value: 'High (HALS UV Stabilized)' }
    ],
    availableColors: ['Ocean Blue', 'Dark Green', 'Fluorescent Yellow', 'Bright Orange', 'Red / Pink', 'Natural White'],
    image: '/assets/aistudio/Alibaba97dee5088692c53fc1eafa996530f207_original_842df11e.png',
    gallery: [
      '/assets/aistudio/Alibaba97dee5088692c53fc1eafa996530f207_original_842df11e.png',
      '/assets/aistudio/IMG-20260807-WA0034.jpg_d4344abe.jpeg',
      '/assets/aistudio/IMG-20260807-WA0033.jpg_4ff0e81e.jpeg'
    ],
    alt: 'High-tenacity PE Fishing Twine multi-colour hanks manufactured by OM POLYMERS Gujarat'
  },
  {
    id: 'pe-twisted-twine',
    name: 'PE Twisted Twine',
    category: 'Twines',
    polymerType: 'Polyethylene (PE / HDPE)',
    seoHeadline: 'PE Twisted Twine Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'Strong, Knot-Resistant Polyethylene Twisted Twine for Fishing Nets, Agriculture, Masonry Line & General Tying.',
    shortDescription: 'Strong, knot-resistant PE twisted twine in 0.9 mm to 7.2 mm sizes built for fishing nets, tomato trellis, construction layout, and agricultural tying.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable PE Twisted Twine Manufacturer and Exporter in India, offering quality polyethylene twisted twine engineered for fishing nets, net repair, agriculture, masonry work, construction line marking, and aquaculture. Manufactured using high-grade polyethylene (PE) raw materials, our twisted twine provides excellent strength, durability, smooth finishing, and reliable resistance to water, UV exposure, and abrasion.',
      'Our PE Twisted Twine is produced in sizes ranging from 0.9 mm to 7.2 mm with balanced twisting, consistent thickness, and firm knot-holding performance. Whether used for net repairing at sea, supporting tomato plants in agriculture, or marking straight alignment lines on construction sites, OM POLYMERS delivers dependable twine built for demanding daily conditions.',
      'With a focus on consistent quality, flexible customization, and customer satisfaction, we serve fishing net makers, agricultural suppliers, building contractors, hardware wholesalers, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable PE Twisted Twine Manufacturer and Exporter in India, offering quality polyethylene twisted twine engineered for fishing nets, net repair, agriculture, masonry work, construction line marking, and aquaculture. Manufactured using high-grade polyethylene (PE) raw materials, our twisted twine provides excellent strength, durability, smooth finishing, and reliable resistance to water, UV exposure, and abrasion. Our PE Twisted Twine is produced in sizes ranging from 0.9 mm to 7.2 mm with balanced twisting, consistent thickness, and firm knot-holding performance. Whether used for net repairing at sea, supporting tomato plants in agriculture, or marking straight alignment lines on construction sites, OM POLYMERS delivers dependable twine built for demanding daily conditions. With a focus on consistent quality, flexible customization, and customer satisfaction, we serve fishing net makers, agricultural suppliers, building contractors, hardware wholesalers, and international importers.',
    detailedFeatures: [
      {
        title: 'High-Quality Polyethylene Construction',
        description: 'OM POLYMERS PE Twisted Twine is manufactured using high-grade polyethylene raw material to deliver reliable tensile strength, uniform thickness, and lasting durability across commercial and industrial work.'
      },
      {
        title: 'Durable Performance for Marine & Wet Use',
        description: 'Designed to handle harsh marine conditions, saltwater exposure, and moisture, our PE twisted twine maintains its structural strength without weakening or rotting over time.'
      },
      {
        title: 'Consistent Quality & Multiple Size Options',
        description: 'Available in diameters ranging from 0.9 mm to 7.2 mm—including the popular 2 mm size—our twine delivers predictable runnage and smooth handling for distributors, contractors, and bulk buyers.'
      },
      {
        title: 'Vibrant Colours for Net Making & Repair',
        description: 'Supplied in multiple vibrant shades with a smooth finish and strong knot-holding capacity, making it dependable for professional fishing net manufacturing and on-site repair work.'
      },
      {
        title: 'Heavy-Duty Reliability for Aquaculture',
        description: 'Widely chosen for aquaculture tasks including fish farming, net installations, and cage support systems, where tensile strength and continuous outdoor durability are essential.'
      },
      {
        title: 'Ideal for Tomato Trellis & Garden Support',
        description: 'Lightweight and flexible with strong holding power, our PE twisted twine performs smoothly for tomato plant support, vineyard trellising, garden tying, and crop bundling.'
      },
      {
        title: 'Precision Mason Line & Construction Layout',
        description: 'Used across building projects as mason string line and plumb line, helping workers achieve straight line marking, accurate leveling, and dependable alignment.'
      },
      {
        title: 'Export-Standard Packaging & Customization',
        description: 'OM POLYMERS supplies PE twisted twine in coils, spools, or bundles with custom sizes, colours, packaging, and labelling suited to domestic trade and international shipments.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'High-grade virgin polyethylene (PE) raw materials',
      'Wide size range from 0.9 mm to 7.2 mm',
      'Strong knot-resistant balanced twist construction',
      'Water-, UV-, and abrasion-resistant performance',
      'Suitable for fishing, aquaculture, farming, and masonry',
      'Vibrant colour availability and smooth handling finish',
      'Custom sizes, colours, packaging, and labelling',
      'Dedicated focus on consistent quality and service'
    ],
    closingSection: {
      heading: 'Your Reliable PE Twisted Twine Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we understand the need for smooth handling, accurate thickness, and dependable knot strength across fishing, agriculture, and construction applications. Our goal is to deliver PE twisted twine that performs consistently in every environment.',
        'If you are looking for a dependable PE Twisted Twine Manufacturer, Mason Line Twine Supplier, or Polyethylene Twine Exporter in India, OM POLYMERS is ready to support your requirements.',
        'Contact OM POLYMERS today for product details, technical specifications, bulk orders, customized requirements, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Size', value: '0.9 mm to 7.2 mm' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom sizes, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is PE twisted twine used for?',
        answer: 'PE twisted twine is widely used for fishing net manufacturing, net repairing, tomato trellis, and mason string line applications. It is suitable for agricultural, fishing, aquaculture, and construction requirements.'
      },
      {
        question: 'What sizes are available in PE twisted twine?',
        answer: 'We manufacture PE twisted twine in sizes ranging from 0.9 mm to 7.2 mm. The 2 mm PE twisted twine is a popular choice for netting, repair, and agricultural applications.'
      },
      {
        question: 'Is 2 mm PE twisted twine suitable for net manufacturing and repairing?',
        answer: 'Yes, 2 mm PE twisted twine is suitable for fishing net manufacturing, net repairing, and other netting applications. It can be selected according to your required net specifications.'
      },
      {
        question: 'Can PE twisted twine be used for tomato trellis?',
        answer: 'Yes, PE twisted twine is widely used for tomato trellis, climbing crops, and plant support applications. Different twine sizes can be selected according to crop weight and support systems.'
      },
      {
        question: 'Is PE twisted twine suitable for mason string line?',
        answer: 'Yes, PE twisted twine is suitable for mason string line and plumb line applications in construction. It is used for marking straight lines, accurate alignment, and layout work.'
      },
      {
        question: 'Can I order PE twisted twine in different colours and packaging?',
        answer: 'Yes, custom colour, spool, coil, and export packaging options are available based on your requirements. Contact OM POLYMERS to discuss customized options for bulk and export orders.'
      }
    ],
    highlights: [
      '0.9 mm – 7.2 mm',
      'Balanced Twisted Lay',
      'UV & Abrasion Resistant',
      'High Knot Security',
      'Fishing · Agriculture · Masonry',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Fishing · Agriculture · Masonry',
    packingSummary: 'Coils, Spools, Bundles & Export Packaging',
    materialInfo: 'Formulated with high-grade virgin Polyethylene (PE) and HDPE blends for dependable tensile strength, smooth twist geometry, and weather endurance.',
    keyFeatures: [
      'High-quality PE twisted twine with strong tensile performance',
      'Durable for marine saltwater, moisture, and outdoor conditions',
      'Available in vibrant colours for net making and repair',
      'Heavy-duty reliability for aquaculture cage support',
      'Ideal for tomato trellis, garden tying, and plumb line layout',
      'Export-standard packaging with custom sizes and labelling'
    ],
    benefits: [
      'High runnage per kilogram ensures cost-effective industrial packing and farm use',
      'Reliable tensile performance reduces breakage during tight bundling or alignment',
      'All-weather resilience prevents degradation in monsoon and high-heat conditions'
    ],
    applications: [
      'Fishing net manufacturing and assembly',
      'Commercial fishing net repairing and mending',
      'Aquaculture net installations and cage support',
      'Tomato trellis and climbing crop support',
      'Garden tying, nursery, and horticultural use',
      'Mason string line and plumb line marking',
      'Construction alignment and layout work',
      'Agricultural bundling and farm utility',
      'General-purpose industrial and packaging tying'
    ],
    commercialUses: [
      'Commercial fisheries & net fabrication workshops',
      'Commercial agriculture & horticulture farms',
      'Building contractors & masonry supplies',
      'Logistics, wholesale, and export distributors'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'Virgin Polyethylene (PE)' },
      { label: 'Twist Direction', value: 'S-Twist / Z-Twist Balanced' },
      { label: 'Available Size', value: '0.9 mm to 7.2 mm' },
      { label: 'Package Type', value: 'Coils, Spools, and Bundles (Export-Standard)' },
      { label: 'Moisture Regain', value: '< 0.05% (Non-hygroscopic)' },
      { label: 'Melting Point', value: '130°C - 135°C' }
    ],
    availableColors: ['Bright Orange', 'Industrial Blue', 'Yellow', 'Red', 'Green', 'White', 'Black'],
    image: '/assets/aistudio/twine_spools_separate_3871b392.png',
    gallery: [
      '/assets/aistudio/twine_spools_separate_3871b392.png',
      '/assets/aistudio/IMG-20261119-WA0038.jpg_98278739.jpeg',
      '/assets/aistudio/file_00000000dc988211bdb23e6dcd3626c1_124729ec.png'
    ],
    alt: 'PE Twisted Twine spools, coils, and multi-color packs by OM POLYMERS'
  },
  {
    id: 'polyethylene-rope',
    name: 'Polyethylene (PE) Rope',
    category: 'Ropes',
    polymerType: 'Polyethylene (PE / HDPE)',
    seoHeadline: 'Polyethylene (PE) Rope Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'Strong, Lightweight, Floatable HDPE Rope for Marine, Fishing, Agriculture, Cargo & Industrial Use.',
    shortDescription: 'Strong, lightweight, floatable PE rope in 2 mm to 32 mm diameters built for marine, fishing, agriculture, cargo, and outdoor applications.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable Polyethylene (PE) Rope Manufacturer and Exporter in India, offering strong, lightweight, and floatable rope engineered for marine, fishing, agriculture, cargo, and general industrial use. Manufactured from quality PE/HDPE raw material, our polyethylene rope delivers dependable strength, weather resistance, easy handling, and long-lasting performance.',
      'Available in diameters ranging from 2 mm to 32 mm in 3-strand or custom construction, our PE Rope keeps its strength and flexibility even when exposed to water. With good resistance to abrasion, sunlight, moisture, and routine wear, it performs reliably across both everyday tying tasks and heavy outdoor work.',
      'Focused on consistent quality, flexible customization, and customer satisfaction, OM POLYMERS supplies fishing fleets, farms, port operators, transport businesses, hardware wholesalers, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable Polyethylene (PE) Rope Manufacturer and Exporter in India, offering strong, lightweight, and floatable rope engineered for marine, fishing, agriculture, cargo, and general industrial use. Manufactured from quality PE/HDPE raw material, our polyethylene rope delivers dependable strength, weather resistance, easy handling, and long-lasting performance. Available in diameters ranging from 2 mm to 32 mm in 3-strand or custom construction, our PE Rope keeps its strength and flexibility even when exposed to water. With good resistance to abrasion, sunlight, moisture, and routine wear, it performs reliably across both everyday tying tasks and heavy outdoor work. Focused on consistent quality, flexible customization, and customer satisfaction, OM POLYMERS supplies fishing fleets, farms, port operators, transport businesses, hardware wholesalers, and international importers.',
    detailedFeatures: [
      {
        title: 'High Strength & Reliable Performance',
        description: 'OM POLYMERS PE Rope is manufactured from quality HDPE material to provide dependable tensile strength and durability across everyday, agricultural, industrial, and cargo-handling applications.'
      },
      {
        title: 'Lightweight, Floatable & Easy to Handle',
        description: 'With a specific gravity below water, polyethylene rope floats naturally and remains light and flexible—making it convenient to carry, tie, pull, and retrieve in wet or dry conditions.'
      },
      {
        title: 'Weather & UV Resistance for Outdoors',
        description: 'Built for outdoor service, our UV-stabilized PE rope withstands prolonged sunlight exposure, rain, humidity, and seasonal temperature changes without weakening prematurely.'
      },
      {
        title: 'Abrasion & Wear Resistance',
        description: 'Designed for regular handling and contact with rough surfaces, the rope offers strong resistance to surface friction and wear, supporting dependable performance during repeated use.'
      },
      {
        title: 'Wide Diameter Range (2 mm to 32 mm)',
        description: 'Manufactured from 2 mm to 32 mm in 3-strand or custom constructions—including popular 3 mm PE rope—allowing buyers to match diameter and strength precisely to each task.'
      },
      {
        title: 'Moisture, Rot & Chemical Stability',
        description: 'Because HDPE absorbs virtually no water, the rope maintains its strength and flexibility when wet while resisting rot, mildew, acids, alkalis, and petroleum contact.'
      },
      {
        title: 'Versatile Indoor & Outdoor Utility',
        description: 'From routine bundling and crop support to demanding marine mooring, fishing gear, and cargo securing, PE rope provides a dependable multi-purpose cordage solution.'
      },
      {
        title: 'Custom Export Packing & Bulk Supply',
        description: 'Supplied in coils with export-standard packaging and custom sizes, colours, and labelling options tailored for domestic distributors and worldwide container shipments.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Quality PE/HDPE raw material for reliable strength',
      'Wide diameter range from 2 mm to 32 mm',
      '3-strand construction or custom lay options',
      'Lightweight, flexible, and naturally floatable',
      'UV, weather, moisture, and abrasion resistant',
      'Suitable for fishing, marine, farm, and cargo use',
      'Custom sizes, colours, packaging, and labelling',
      'Reliable manufacturing focus on customer needs'
    ],
    closingSection: {
      heading: 'Your Reliable Polyethylene (PE) Rope Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we understand that dependable buoyancy, durability, and easy handling are essential in marine, agricultural, and industrial rope applications. Our goal is to manufacture consistent PE ropes that perform reliably day after day.',
        'If you are looking for a dependable Polyethylene Rope Manufacturer, HDPE Rope Supplier, or PE Rope Exporter in India, OM POLYMERS is ready to serve your business requirements.',
        'Contact OM POLYMERS today for product details, breaking strength specifications, bulk orders, customized diameters, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Diameter', value: '2 mm to 32 mm' },
      { label: 'Construction', value: '3-Strand / As per requirements' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom sizes, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is PE rope used for?',
        answer: 'PE rope is widely used in marine, agriculture, and fishing industries. It is suitable for fishing nets, mooring, crop support, cargo tying, and various industrial applications.'
      },
      {
        question: 'What sizes are available in PE rope?',
        answer: 'We manufacture polyethylene rope in sizes ranging from 2 mm to 32 mm. Different rope diameters and 3-strand or custom constructions are available for commercial and industrial orders.'
      },
      {
        question: 'Is 3 mm PE rope suitable for fishing applications?',
        answer: 'Yes, 3 mm PE rope is suitable for fishing and general-purpose applications, depending on the required strength and usage conditions.'
      },
      {
        question: 'Can PE rope be used for agricultural applications?',
        answer: 'Yes, PE rope is widely used in agriculture for crop support, fencing, tying, bundling, and other general farming applications. Different diameters are available based on the application.'
      },
      {
        question: 'What is the breaking strength of PE rope?',
        answer: 'The breaking strength of polyethylene rope depends on its diameter and construction. Contact OM POLYMERS for detailed technical specifications and strength information for your required rope size.'
      },
      {
        question: 'Can I order PE rope in bulk for export?',
        answer: 'Yes, OM POLYMERS manufactures and exports PE rope in bulk quantities with export-standard packaging. Share your required diameter, quantity, and destination country to receive a quotation.'
      }
    ],
    highlights: [
      '2 mm – 32 mm',
      '3-Strand / Custom',
      'UV & Weather Resistant',
      'Floats on Water',
      'Marine · Agriculture · Cargo',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Marine · Fishing · Agriculture · Cargo',
    packingSummary: 'Coils & Export-Standard Packaging',
    materialInfo: '100% virgin High-Density Polyethylene (PE/HDPE) monofilament yarns, extruded with thermal and UV stabilizer masterbatch.',
    keyFeatures: [
      'High strength and reliable performance for industrial and cargo tasks',
      'Lightweight, floatable, and easy to handle wet or dry',
      'Weather and UV resistance for continuous outdoor exposure',
      'Abrasion and wear resistance for repeated daily handling',
      'Wide 2 mm to 32 mm diameter range in 3-strand or custom lay',
      'Export-standard packaging with custom sizes, colours, and labelling'
    ],
    benefits: [
      'Prevents fouling on propellers and underwater obstacles due to positive float',
      'Lightweight construction reduces crew fatigue during marine line handling',
      'Long operational lifespan even in harsh coastal and outdoor environments'
    ],
    applications: [
      'Marine docking and auxiliary boat mooring lines',
      'Commercial fishing vessel rigging and net framing',
      '3 mm fishing and general-purpose utility lines',
      'Agricultural crop support, bundling, and tying',
      'Farm fencing and livestock tethering',
      'Greenhouse and shade-net structural lines',
      'Cargo handling and truck tie-downs',
      'Industrial utility rigging and boundary cordons',
      'Everyday indoor and outdoor tying tasks'
    ],
    commercialUses: [
      'Shipping and port operations',
      'Fishing vessel fleet operators',
      'Agricultural and farming cooperatives',
      'Heavy transport, logistics, and export buyers'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'High Density Polyethylene (PE / HDPE)' },
      { label: 'Construction', value: '3-Strand / As per requirements' },
      { label: 'Available Diameter', value: '2 mm to 32 mm' },
      { label: 'Packaging', value: 'Coils (Export-Standard Packaging)' },
      { label: 'Specific Gravity', value: '0.95 (Floats)' },
      { label: 'Elongation at Break', value: 'Approx. 20% - 25%' }
    ],
    availableColors: ['Vibrant Yellow', 'Ocean Blue', 'Emerald Green', 'Orange', 'Red', 'White'],
    image: '/assets/aistudio/1794894139266_a0574bbb.png',
    gallery: [
      '/assets/aistudio/1794894139266_a0574bbb.png',
      '/assets/aistudio/1794894132261_640a39c0.png',
      '/assets/aistudio/1794894116565_ac759653.png',
      '/assets/aistudio/1794894110445_58da913c.png',
      '/assets/aistudio/1794894045973_78c4d536.png',
      '/assets/aistudio/IMG-20260915-WA0028.jpg_11cd4e30.jpeg',
      '/assets/aistudio/IMG-20261130-WA0028.jpg_6a0819d5.jpeg'
    ],
    alt: 'Polyethylene PE Rope coils in yellow, blue, orange, red, and green by OM POLYMERS'
  },
  {
    id: 'polypropylene-rope',
    name: 'Polypropylene (PP) Rope',
    category: 'Ropes',
    polymerType: 'Polypropylene (PP)',
    seoHeadline: 'Polypropylene (PP) Rope Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'Strong, Lightweight, Water & UV-Resistant 3-Strand & 4-Strand PP Rope for Marine, Agriculture, Construction & Industrial Use.',
    shortDescription: 'Strong, lightweight, water-resistant PP rope in 4 mm to 32 mm diameters (3-strand / 4-strand) with UV protection for marine, construction, and industrial use.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable Polypropylene (PP) Rope Manufacturer and Exporter in India, delivering high-quality, durable, and cost-effective rope solutions across diverse industries. Manufactured from premium-grade polypropylene material, our PP rope offers high strength, lightweight handling, and excellent water resistance for marine, agriculture, construction, fishing, and industrial use.',
      'Engineered in diameters from 4 mm to 32 mm with strong 3-strand and 4-strand construction, our Polypropylene Rope combines UV resistance, chemical protection, flexibility, and abrasion durability. It floats naturally on water and delivers dependable handling even in demanding wet, humid, or outdoor working conditions.',
      'With a commitment to consistent manufacturing standards, flexible customization, and customer satisfaction, OM POLYMERS serves transport companies, civil contractors, fishing and marine operators, wholesale hardware distributors, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable Polypropylene (PP) Rope Manufacturer and Exporter in India, delivering high-quality, durable, and cost-effective rope solutions across diverse industries. Manufactured from premium-grade polypropylene material, our PP rope offers high strength, lightweight handling, and excellent water resistance for marine, agriculture, construction, fishing, and industrial use. Engineered in diameters from 4 mm to 32 mm with strong 3-strand and 4-strand construction, our Polypropylene Rope combines UV resistance, chemical protection, flexibility, and abrasion durability. It floats naturally on water and delivers dependable handling even in demanding wet, humid, or outdoor working conditions. With a commitment to consistent manufacturing standards, flexible customization, and customer satisfaction, OM POLYMERS serves transport companies, civil contractors, fishing and marine operators, wholesale hardware distributors, and international importers.',
    detailedFeatures: [
      {
        title: 'Lightweight & Floatable Construction',
        description: 'Our Polypropylene (PP) Rope is lightweight, flexible, and naturally floatable (Sp. Gr. 0.91), making it easy to handle and efficient for marine, boating, fishing, and water transport applications.'
      },
      {
        title: 'High Strength & Dependable Load Handling',
        description: 'Manufactured from high-tenacity polypropylene material, our PP rope offers strong tensile strength and durability suited for heavy-duty industrial tasks, cargo handling, construction, and transport.'
      },
      {
        title: 'UV Resistance for Extended Outdoor Service',
        description: 'Engineered with UV protection, OM POLYMERS PP Rope withstands prolonged sunlight exposure without losing flexibility or strength across farming, marine, and open job sites.'
      },
      {
        title: 'Water & Chemical Resistant Performance',
        description: 'Performs reliably in wet, humid, and chemical-exposed environments, resisting acids, alkalis, and solvents while preserving diameter and working strength.'
      },
      {
        title: 'Superior Flexibility & Abrasion Resistance',
        description: 'Built for long-term service, our PP rope provides balanced flexibility, shock absorption, and surface wear resistance suitable for warehouse, transport, and rigging duties.'
      },
      {
        title: '3-Strand & 4-Strand Construction Options',
        description: 'Available in firm 3-strand and 4-strand constructions from 4 mm to 32 mm diameters, letting commercial buyers pick the ideal balance of grip, strength, and flexibility.'
      },
      {
        title: 'Versatile Multi-Industry Utility',
        description: 'Trusted across marine mooring, fishing net support, construction safety barriers, truck tarp tie-downs, agricultural crop bundling, and general industrial tying.'
      },
      {
        title: 'Bulk Export Packing & Custom Branding',
        description: 'Supplied in multiple colours and coil lengths with export-standard packaging, custom labelling, and FOB/CIF container shipping from Mundra Port, India.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Premium-grade 100% polypropylene (PP) material',
      'Available in 4 mm to 32 mm (3-strand & 4-strand)',
      'Lightweight and naturally floatable (Sp. Gr. 0.91)',
      'Water-, UV-, and chemical-resistant performance',
      'Good flexibility, grip, and abrasion resistance',
      'Cost-effective solution for bulk industrial buyers',
      'Custom sizes, colours, packaging, and labelling',
      'Reliable manufacturing and customer-focused support'
    ],
    closingSection: {
      heading: 'Your Reliable Polypropylene (PP) Rope Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we build polypropylene ropes that deliver the balance of strength, light weight, chemical resistance, and cost efficiency that commercial industries rely on every day.',
        'If you are looking for a dependable Polypropylene Rope Manufacturer, 3-Strand / 4-Strand PP Rope Supplier, or Industrial Rope Exporter in India, OM POLYMERS is ready to serve your business requirements.',
        'Contact OM POLYMERS today for product details, breaking strength specifications, bulk orders, customized colours, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Construction', value: '3-Strand / 4-Strand' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom sizes, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is PP rope used for?',
        answer: 'PP rope is widely used in marine, construction, agriculture, and fishing industries. It is suitable for mooring, fishing net support, cargo securing, general-purpose tying, and industrial applications.'
      },
      {
        question: 'What sizes are available in PP rope?',
        answer: 'We manufacture polypropylene rope in sizes ranging from 4 mm to 32 mm in 3-strand and 4-strand constructions for various commercial and industrial applications.'
      },
      {
        question: 'What size PP rope is suitable for marine applications?',
        answer: 'The suitable PP rope size depends on the marine application and required strength. We offer 4 mm to 32 mm polypropylene ropes to match different mooring, boating, and fishing requirements.'
      },
      {
        question: 'How strong and durable is polypropylene rope?',
        answer: 'PP rope offers high tensile strength, good flexibility, UV protection, and resistance to water, chemicals, and wear—ensuring dependable performance in demanding outdoor and industrial tasks.'
      },
      {
        question: 'Is PP rope suitable for fishing applications?',
        answer: 'Yes, polypropylene rope is used in fishing applications, including fishing net support, tying, and general-purpose fishing operations. The suitable diameter depends on the intended use.'
      },
      {
        question: 'What is the breaking strength of PP rope?',
        answer: 'The breaking strength of polypropylene rope depends on its diameter and construction. Contact OM POLYMERS for detailed strength specifications for your required rope size.'
      },
      {
        question: 'Can I order PP rope in bulk for export?',
        answer: 'Yes, OM POLYMERS manufactures and exports polypropylene rope in bulk quantities. Share your required diameter, quantity, and destination country to receive a quotation.'
      }
    ],
    highlights: [
      '4 mm – 32 mm',
      '3-Strand & 4-Strand',
      'UV & Chemical Resistant',
      'Lightweight & Floats',
      'Marine · Construction · Industrial',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Marine · Construction · Agriculture · Industrial',
    packingSummary: 'Coils & Export-Standard Packaging',
    materialInfo: 'High-tenacity Polypropylene (PP) homopolymer with antioxidants and UV protective compounds.',
    keyFeatures: [
      'Lightweight and naturally floatable for easy marine handling',
      'High-strength PP construction for cargo, construction, and industry',
      'UV-resistant formula for long-lasting outdoor exposure',
      'Water- and chemical-resistant performance in wet environments',
      'Superior flexibility and abrasion resistance for repeated use',
      'Available in 4 mm to 32 mm (3-strand / 4-strand) with export packing'
    ],
    benefits: [
      'Cost-effective alternative to heavy natural fiber and nylon cordage',
      'Does not stiffen, shrink, or freeze when exposed to moisture and cold',
      'Easy to store and handle without rot or mildew concerns'
    ],
    applications: [
      'Marine mooring, boating, and harbor towing lines',
      'Fishing net support and general fishing operations',
      'Commercial trucking and flatbed cargo securing',
      'Trailer tarpaulin tie-downs and load lashing',
      'Construction safety barriers and perimeter lines',
      'Scaffolding ties and general hoist utility',
      'Agricultural crop bundling and farm tying',
      'Warehouse packaging and industrial tying',
      'Wholesale hardware and general utility rigging'
    ],
    commercialUses: [
      'Transportation & overland logistics companies',
      'General civil engineering and construction contractors',
      'Marine ship chandlers and dock operators',
      'Wholesale hardware distribution & export networks'
    ],
    technicalSpecs: [
      { label: 'Composition', value: '100% Polypropylene (PP)' },
      { label: 'Structure', value: '3-Strand / 4-Strand Twisted' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Packaging', value: 'Coils (Export-Standard Packaging)' },
      { label: 'Specific Gravity', value: '0.91 (Floats)' },
      { label: 'Melting Temperature', value: '165°C' }
    ],
    availableColors: ['Royal Blue', 'Bright Yellow', 'Signal Red', 'Green', 'Black', 'White'],
    image: '/assets/aistudio/1794894164884_e2a7a5b3.png',
    gallery: [
      '/assets/aistudio/1794894164884_e2a7a5b3.png',
      '/assets/aistudio/1794894437210_ed75bb95.png',
      '/assets/aistudio/1794894504894_b524ebfd.png',
      '/assets/aistudio/IMG-20261119-WA0036.jpg_c012bca0.jpeg',
      '/assets/aistudio/1794894222752_53d174b0.png',
      '/assets/aistudio/1794894363478_0594c477.png'
    ],
    alt: 'Polypropylene PP Rope coils in white and yellow with blue and red tracers by OM POLYMERS'
  },
  {
    id: 'baler-twine',
    name: 'Baler Twine',
    category: 'Twines',
    polymerType: 'Polypropylene (PP)',
    seoHeadline: 'PP Baler Twine Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'High-Strength UV-Stabilized Polypropylene Baler Twine for Hay Baling, Straw Bundling, Horticulture & Packaging.',
    shortDescription: 'High-strength PP baler twine from 5,000 to 120,000 denier (up to 660 KGF) built for hay baling, straw bundling, knotter reliability, and packaging.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable PP Baler Twine Manufacturer and Exporter in India, offering high-strength polypropylene baler twine designed for agriculture, hay baling, straw bundling, horticulture, and packaging applications. Manufactured from quality UV-stabilized polypropylene, our baler twine delivers dependable binding strength, smooth feeding, and reliable durability throughout harvesting, storage, and transport.',
      'Available across an extensive denier range from 5,000 to 120,000 Denier—with breaking strengths up to 660 KGF depending on specification—our Baler Twine is engineered for smooth operation through compatible round and square baler knotters. It helps keep bales securely tied while minimizing tying interruptions in the field.',
      'With a focus on consistent denier, reliable knot performance, and customer satisfaction, OM POLYMERS supplies commercial farms, agricultural contractors, distributors, packaging buyers, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable PP Baler Twine Manufacturer and Exporter in India, offering high-strength polypropylene baler twine designed for agriculture, hay baling, straw bundling, horticulture, and packaging applications. Manufactured from quality UV-stabilized polypropylene, our baler twine delivers dependable binding strength, smooth feeding, and reliable durability throughout harvesting, storage, and transport. Available across an extensive denier range from 5,000 to 120,000 Denier—with breaking strengths up to 660 KGF depending on specification—our Baler Twine is engineered for smooth operation through compatible round and square baler knotters. It helps keep bales securely tied while minimizing tying interruptions in the field. With a focus on consistent denier, reliable knot performance, and customer satisfaction, OM POLYMERS supplies commercial farms, agricultural contractors, distributors, packaging buyers, and international importers.',
    detailedFeatures: [
      {
        title: 'High-Strength Polypropylene Baler Twine',
        description: 'Engineered for demanding round and square baling operations, OM POLYMERS agricultural twine offers dependable tensile strength and knot holding to keep bales firmly tied during handling and transport.'
      },
      {
        title: 'Wide Denier Range (5,000 to 120,000 Denier)',
        description: 'Available from 5,000 to 120,000 denier with breaking strengths up to 660 KGF depending on specification, helping buyers match twine precisely to crop type, bale density, and machinery.'
      },
      {
        title: 'UV-Stabilized for Outdoor Agricultural Use',
        description: 'Manufactured using UV-stabilized polypropylene, our baler twine holds up reliably during sunlight exposure in hay fields, farmyards, and outdoor storage stacks.'
      },
      {
        title: 'Reliable Knotter Compatibility & Smooth Feed',
        description: 'Consistent twine quality and smooth finishing support even feeding through compatible baler knotters, reducing tying interruptions, jam-ups, and operational downtime.'
      },
      {
        title: 'Lightweight & Easy-Handling Spools',
        description: 'Combines lightweight spools with strong holding power, making it simple to load into balers and convenient during bale stacking, transport, and field operations.'
      },
      {
        title: 'Moisture, Rot & Storage Durability',
        description: 'Polypropylene resists damp ground contact, mildew, and soil microbes, helping protect tightly tied hay, straw, silage, and crop residue stacks through seasonal storage.'
      },
      {
        title: 'Versatile Farming, Horticulture & Packaging',
        description: 'Widely suitable for hay and straw baling, sugarcane trash bundling, horticultural plant support, and industrial cardboard or waste packaging applications.'
      },
      {
        title: 'Colours, Custom Specs & Export Supply',
        description: 'Available in white, yellow, black, brown, and custom shades with tailored denier, packaging, and labelling for distributors, importers, and bulk container orders.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Wide denier range: 5,000 to 120,000 Denier',
      'Breaking strengths up to 660 KGF (grade dependent)',
      'UV-stabilized polypropylene for outdoor exposure',
      'Smooth finishing for reliable baler knotter feeding',
      'Strong knot retention for round and square bales',
      'Available in white, yellow, black, brown & custom colours',
      'Custom denier, packaging, and export labelling',
      'Consistent quality and customer-focused supply'
    ],
    closingSection: {
      heading: 'Your Reliable PP Baler Twine Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we understand that dependable knot strength and uninterrupted baler feeding are essential during every harvest season. Our goal is to provide consistent PP baler twine tailored to your crop, baler, and packaging specifications.',
        'If you are looking for a dependable PP Baler Twine Manufacturer, Hay Baling Twine Supplier, or Agricultural Twine Exporter in India, OM POLYMERS is ready to support your requirements.',
        'Contact OM POLYMERS today for product details, denier specifications, bulk orders, customized packaging, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Denier', value: '5,000 to 120,000 Denier' },
      { label: 'Material', value: 'Polypropylene (PP)' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom denier, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is polypropylene baler twine used for?',
        answer: 'PP baler twine is widely used for agricultural baling, crop bundling, packaging, and horticulture applications. It is suitable for securing hay, straw, and other agricultural materials.'
      },
      {
        question: 'What denier options are available in PP baler twine?',
        answer: 'We manufacture polypropylene baler twine ranging from 5,000 denier to 120,000 denier, with breaking strengths up to 660 KGF depending on the specification.'
      },
      {
        question: 'Is PP baler twine suitable for hay and straw baling?',
        answer: 'Yes, polypropylene baler twine is engineered for round and square balers tying hay, straw, silage, and other agricultural crops.'
      },
      {
        question: 'Can PP baler twine be used for horticulture?',
        answer: 'Yes, PP baler twine is used in horticulture for plant support, crop bundling, and nursery tying applications. Different denier options are available according to your requirements.'
      },
      {
        question: 'Is polypropylene baler twine suitable for packaging applications?',
        answer: 'Yes, PP baler twine is used for bundling and securing various materials in the packaging and recycling industries. The suitable denier depends on the load and application.'
      },
      {
        question: 'Can I order PP baler twine in bulk for export?',
        answer: 'Yes, OM POLYMERS manufactures and exports PP baler twine in bulk quantities. Share your required denier, colour, quantity, and destination country to receive a quotation.'
      }
    ],
    highlights: [
      '5,000 – 120,000 Denier',
      'Up to 660 KGF Strength',
      'UV Stabilized PP',
      'Smooth Knotter Feed',
      'Hay Baling · Farming · Packaging',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Hay Baling · Farming · Horticulture · Packaging',
    packingSummary: 'Cylindrical Spools & Export-Standard Packaging',
    materialInfo: 'High-tenacity UV-stabilized Polypropylene (PP) engineered for consistent denier, knot holding, and smooth feeding through round and square balers.',
    keyFeatures: [
      'High-strength PP baler twine for round and square baling',
      'UV-resistant polypropylene suitable for outdoor sunlight exposure',
      'Lightweight spools that load and feed smoothly through balers',
      'Reliable knotter compatibility reducing tying interruptions',
      'Wide 5,000 to 120,000 denier range with strength up to 660 KGF',
      'Available in white, yellow, black, brown, and custom export packing'
    ],
    benefits: [
      'Eliminates bale bursts during high-speed field baling and hauling',
      'Reduces machinery downtime and wear on automated knotters',
      'Protects harvested biomass, fodder, and straw throughout seasonal storage'
    ],
    applications: [
      'Hay baling with round and square balers',
      'Straw, silage, and alfalfa bale compaction',
      'Sugarcane trash and biomass crop residue bundling',
      'Horticultural plant support and nursery tying',
      'Corrugated cardboard recycling bale binding',
      'Plastic scrap and industrial waste baling',
      'Commercial dairy and livestock fodder storage',
      'Contract harvesting and field baling services',
      'General industrial and agricultural packaging'
    ],
    commercialUses: [
      'Commercial grain, dairy, and livestock farming operations',
      'Agricultural contract baling and harvesting services',
      'Industrial recycling plants and scrap bundling yards',
      'Agricultural equipment distributors & export buyers'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'Polypropylene (PP) — UV Stabilized' },
      { label: 'Form', value: 'Fibrillated Twisted Tape' },
      { label: 'Available Denier', value: '5,000 to 120,000 Denier' },
      { label: 'Breaking Strength', value: 'Up to 660 KGF (depending on spec)' },
      { label: 'Packaging', value: 'Spools (Export-Standard Packaging)' },
      { label: 'Knot Performance', value: 'Calibrated for baler knotter systems' }
    ],
    availableColors: ['White', 'Yellow', 'Black', 'Brown', 'Custom Colors on Order'],
    image: '/assets/images/products/baler-twine.jpg',
    alt: 'Agricultural Polypropylene Baler Twine spool by OM POLYMERS'
  },
  {
    id: 'ppmf-rope',
    name: 'Polypropylene Multifilament Rope (PPMF)',
    category: 'Ropes',
    polymerType: 'Polypropylene Multifilament',
    seoHeadline: 'PP Multifilament Rope (PPMF) Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'Soft, Strong, Lightweight & Quick-Drying PPMF Rope for Livestock Handling, Agriculture, Marine & Industrial Use.',
    shortDescription: 'Soft, strong, lightweight PPMF rope in 4 mm to 40 mm diameters offering smooth comfortable handling, low water absorption, and quick-drying performance.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable PP Multifilament Rope (PPMF) Manufacturer and Exporter in India, offering soft, flexible, and high-strength polypropylene multifilament ropes designed for comfortable handling and dependable performance. Manufactured from quality polypropylene multifilament yarns, its smooth, non-toxic texture makes it ideal for animal handling, livestock farming, and agricultural tasks.',
      'Available in diameters ranging from 4 mm to 40 mm, our PPMF Rope combines high tensile strength with low water absorption, quick-drying properties, and flexible knotting. Whether used for livestock leads, marine fenders, telecom conduit pulling, or general industrial tying, it delivers smooth, durable performance without stiffening after moisture exposure.',
      'With a commitment to product finish, reliable quality, and customer satisfaction, OM POLYMERS serves livestock farms, agricultural dealers, marine buyers, hardware distributors, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable PP Multifilament Rope (PPMF) Manufacturer and Exporter in India, offering soft, flexible, and high-strength polypropylene multifilament ropes designed for comfortable handling and dependable performance. Manufactured from quality polypropylene multifilament yarns, its smooth, non-toxic texture makes it ideal for animal handling, livestock farming, and agricultural tasks. Available in diameters ranging from 4 mm to 40 mm, our PPMF Rope combines high tensile strength with low water absorption, quick-drying properties, and flexible knotting. Whether used for livestock leads, marine fenders, telecom conduit pulling, or general industrial tying, it delivers smooth, durable performance without stiffening after moisture exposure. With a commitment to product finish, reliable quality, and customer satisfaction, OM POLYMERS serves livestock farms, agricultural dealers, marine buyers, hardware distributors, and international importers.',
    detailedFeatures: [
      {
        title: 'High Tensile Strength for Reliable Performance',
        description: 'OM POLYMERS PP Multifilament Rope offers reliable strength and durability across agricultural, marine, livestock, and industrial applications for tying, securing, and everyday tasks.'
      },
      {
        title: 'Soft & Smooth Texture for Safe Handling',
        description: 'Its fine multifilament surface feels soft and smooth in hand, supporting comfortable handling and suitability for selected livestock and animal-handling applications.'
      },
      {
        title: 'Lightweight & Convenient to Manage',
        description: 'Lightweight polypropylene construction makes PPMF rope easy to carry, knot, coil, and manage across farms, commercial operations, marine decks, and warehouses.'
      },
      {
        title: 'Low Water Absorption & Quick-Drying',
        description: 'Absorbs relatively little water and dries quickly after exposure to moisture—making it dependable for marine work, farming, and outdoor environments.'
      },
      {
        title: 'Excellent Flexibility & Knotting Properties',
        description: 'Supple flexibility lets users tie secure knots smoothly and untie easily, supporting livestock handling, industrial tying, and general-purpose cordage requirements.'
      },
      {
        title: 'Ideal for Livestock & Agricultural Use',
        description: 'Non-toxic, soft-touch multifilament yarn is widely selected for animal halters, leads, livestock handling, and farming applications where rope texture matters.'
      },
      {
        title: 'Wide Diameter Range (4 mm to 40 mm)',
        description: 'Manufactured from 4 mm to 40 mm diameters to serve fine utility cords, halter ropes, marine fender lines, and heavier commercial pulling applications.'
      },
      {
        title: 'Durable Export Packaging & Custom Options',
        description: 'Available in custom sizes, colours, coils, spools, and export-standard packaging with labelling tailored to distributor and importer requirements.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Quality polypropylene (PP) multifilament yarns',
      'Wide diameter range from 4 mm to 40 mm',
      'Soft, smooth, non-toxic texture for comfortable grip',
      'Low water absorption and quick-drying properties',
      'Excellent flexibility and reliable knotting control',
      'Suitable for livestock, farm, marine & industrial use',
      'Custom sizes, colours, packaging, and labelling',
      'Consistent quality and customer-focused supply'
    ],
    closingSection: {
      heading: 'Your Reliable PP Multifilament Rope Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we understand that a soft, smooth texture paired with reliable tensile strength makes all the difference in livestock, marine, and utility rope applications. Our goal is to deliver dependable PPMF ropes built for comfort and durability.',
        'If you are looking for a dependable PP Multifilament Rope Manufacturer, PPMF Rope Supplier, or Soft Handling Rope Exporter in India, OM POLYMERS is ready to support your requirements.',
        'Contact OM POLYMERS today for product details, technical specifications, bulk orders, customized colours, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Diameter', value: '4 mm to 40 mm' },
      { label: 'Material', value: 'Polypropylene (PP)' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom sizes, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is PP multifilament rope used for?',
        answer: 'PP multifilament rope is widely used for animal handling, livestock farming, agricultural tasks, marine fender lines, telecom cable pulling, and general-purpose utility applications.'
      },
      {
        question: 'What sizes are available in PP multifilament rope?',
        answer: 'We manufacture PP multifilament rope in diameters ranging from 4 mm to 40 mm to support different livestock, agricultural, marine, and industrial requirements.'
      },
      {
        question: 'Is PP multifilament rope suitable for livestock handling?',
        answer: 'Yes, PP multifilament rope is well suited for selected livestock and animal-handling applications. Its soft, smooth, non-toxic surface supports comfortable handling during farming operations.'
      },
      {
        question: 'What makes PP multifilament rope different from regular PP rope?',
        answer: 'PP multifilament rope features a significantly softer, smoother, and more supple surface that supports comfortable manual handling, making it ideal where texture and flexibility are important.'
      },
      {
        question: 'Can I order PP multifilament rope in different sizes and colours?',
        answer: 'Yes, custom sizes, colours, packaging, and labelling options are available for bulk and export orders. Contact OM POLYMERS with your specifications for a quotation.'
      }
    ],
    highlights: [
      '4 mm – 40 mm',
      'Soft Multifilament PP',
      'Quick-Drying & Non-Toxic',
      'Easy Knotting',
      'Livestock · Marine · Utility',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Livestock · Agriculture · Marine · Industrial',
    packingSummary: 'Coils, Spools & Export-Standard Packaging',
    materialInfo: '100% continuous Polypropylene Multifilament (FDY) yarns offering soft non-toxic texture, low water absorption, and quick-drying performance.',
    keyFeatures: [
      'High tensile strength for agricultural, marine, and industrial use',
      'Soft and smooth texture safe for livestock and manual handling',
      'Lightweight, flexible, and easy to carry, knot, and manage',
      'Low water absorption with quick-drying performance',
      'Wide 4 mm to 40 mm diameter range',
      'Export-standard packaging with custom sizes and colours'
    ],
    benefits: [
      'Drastically reduces hand fatigue and abrasions during frequent manual handling',
      'Smooth outer surface glides cleanly through conduits, blocks, and halters',
      'Maintains clean aesthetic finish for retail, marine, and farm applications'
    ],
    applications: [
      'Animal handling and livestock farming ropes',
      'Equestrian leads and horse halter lines',
      'Agricultural utility and farm tying',
      'Marine fender lines and pleasure boat mooring',
      'Telecommunication cable pulling and conduit lines',
      'Industrial hoist draw lines and pulley cords',
      'Curtain cords and stagecraft rigging',
      'Safety guide lines and commercial barriers',
      'General-purpose soft-touch utility'
    ],
    commercialUses: [
      'Livestock, dairy, and equestrian supply distributors',
      'Telecom infrastructure contractors & utility providers',
      'Leisure marine, yacht clubs, and boat marinas',
      'Commercial wholesalers and export importers'
    ],
    technicalSpecs: [
      { label: 'Material', value: '100% Polypropylene Multifilament (PP)' },
      { label: 'Construction', value: '3-Strand Twisted / Braided Options' },
      { label: 'Available Diameter', value: '4 mm to 40 mm' },
      { label: 'Specific Gravity', value: '0.91 (Positive Buoyancy)' },
      { label: 'Water Absorption', value: 'Very Low / Quick-Drying' },
      { label: 'Hand Feel', value: 'Soft, Smooth, Non-Toxic' }
    ],
    availableColors: ['Pure White', 'Deep Black', 'Navy Blue', 'Silver Gray', 'Crimson Red'],
    image: '/assets/images/products/ppmf-rope.jpg',
    alt: 'Smooth white Polypropylene Multifilament PPMF Rope coil by OM POLYMERS'
  },
  {
    id: 'polypropylene-tiger-rope',
    name: 'Polypropylene Tiger Rope',
    category: 'Ropes',
    polymerType: 'Polypropylene (PP)',
    seoHeadline: 'Polypropylene Tiger Rope Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'Strong, Lightweight & Durable 3-Strand and 4-Strand PP Tiger Rope for Fishing, Marine, Mooring & Cargo Handling.',
    shortDescription: 'High-visibility polypropylene tiger rope in 4 mm to 32 mm diameters (3-strand & 4-strand) built for fishing, shipping, mooring, and heavy-duty cargo use.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable Polypropylene Tiger Rope Manufacturer and Exporter in India, offering high-quality PP tiger ropes engineered for strength, durability, and dependable performance. Manufactured using polypropylene (PP) with a rugged 3-strand or 4-strand construction, our tiger rope delivers solid load handling, strong abrasion resistance, and long-lasting outdoor use.',
      'Available across diameters from 4 mm to 32 mm—with popular 6 mm to 20 mm sizes for commercial buyers—our Polypropylene Tiger Rope offers UV resistance, lightweight handling, and clear yellow-and-black spiral visibility for fishing, shipping, mooring, cargo securing, and industrial applications.',
      'With a commitment to dependable manufacturing, flexible sizing, and customer satisfaction, OM POLYMERS supplies shipping teams, commercial fishing fleets, transport operators, contractors, hardware wholesalers, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable Polypropylene Tiger Rope Manufacturer and Exporter in India, offering high-quality PP tiger ropes engineered for strength, durability, and dependable performance. Manufactured using polypropylene (PP) with a rugged 3-strand or 4-strand construction, our tiger rope delivers solid load handling, strong abrasion resistance, and long-lasting outdoor use. Available across diameters from 4 mm to 32 mm—with popular 6 mm to 20 mm sizes for commercial buyers—our Polypropylene Tiger Rope offers UV resistance, lightweight handling, and clear yellow-and-black spiral visibility for fishing, shipping, mooring, cargo securing, and industrial applications. With a commitment to dependable manufacturing, flexible sizing, and customer satisfaction, OM POLYMERS supplies shipping teams, commercial fishing fleets, transport operators, contractors, hardware wholesalers, and international importers.',
    detailedFeatures: [
      {
        title: 'High Breaking Strength for Heavy-Duty Use',
        description: 'OM POLYMERS Polypropylene Tiger Rope provides strong tensile strength and reliable load-bearing performance suited for pulling, mooring, securing, and demanding industrial operations.'
      },
      {
        title: '3-Strand & 4-Strand PP Construction',
        description: 'Available in both 3-strand and 4-strand construction, our tiger ropes offer a practical balance of tensile strength, flexibility, grip, and long-term durability.'
      },
      {
        title: 'Excellent Abrasion & Wear Resistance',
        description: 'Built to endure regular friction against rough docks, cargo decks, and heavy equipment, supporting dependable service life under tough industrial and outdoor conditions.'
      },
      {
        title: 'UV & Weather Resistance',
        description: 'UV-stabilized polypropylene helps resist sunlight degradation, moisture, rot, and outdoor weathering—making it reliable for continuous marine and transport environments.'
      },
      {
        title: 'High-Visibility Yellow & Black Pattern',
        description: 'Its signature yellow-and-black tracer pattern improves visibility on docks, flatbed trucks, offshore fishing boats, and active construction zones.'
      },
      {
        title: 'Lightweight & Easy Handling',
        description: 'Lightweight polypropylene makes tiger rope convenient to carry, install, transport, and tie down during everyday shipping, cargo, and site operations.'
      },
      {
        title: 'Multiple Diameters (4 mm to 32 mm)',
        description: 'Offered from 4 mm to 32 mm—including widely preferred 6 mm to 18 mm and 20 mm sizes—so buyers can choose the exact strength and handling profile needed.'
      },
      {
        title: 'Economical Bulk & Export Supply',
        description: 'Combines durability and cost efficiency with custom coil lengths, colours, packaging, and labelling prepared for domestic trade and worldwide export orders.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      'Rugged polypropylene (PP) Danline / Tiger Rope construction',
      'Available in 3-strand and 4-strand profiles',
      'Wide diameter range from 4 mm to 32 mm',
      'High breaking strength and heavy abrasion resistance',
      'UV-, moisture-, and weather-resistant durability',
      'High-visibility yellow-and-black spiral tracer',
      'Custom coil lengths, packaging, and export labelling',
      'Cost-effective supply with consistent quality'
    ],
    closingSection: {
      heading: 'Your Reliable Polypropylene Tiger Rope Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we build tiger ropes that combine high visibility, firm grip, and dependable abrasion strength for demanding fishing, mooring, cargo, and industrial work.',
        'If you are looking for a dependable Polypropylene Tiger Rope Manufacturer, Danline Rope Supplier, or Marine Cargo Rope Exporter in India, OM POLYMERS is ready to fulfill your requirements.',
        'Contact OM POLYMERS today for product details, diameter specifications, bulk orders, customized coil lengths, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Construction', value: '3-Strand / 4-Strand' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom sizes, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is Tiger rope used for?',
        answer: 'Tiger rope is used for fishing, shipping, mooring, cargo handling, marine operations, and transportation. It is suitable for various commercial and heavy-duty industrial applications.'
      },
      {
        question: 'What sizes are available in Tiger rope?',
        answer: 'We manufacture Tiger rope in diameters ranging from 4 mm to 32 mm. Popular commercial sizes include 6 mm to 18 mm as well as 20 mm for marine and cargo requirements.'
      },
      {
        question: 'Which Tiger rope diameter should I choose for my application?',
        answer: 'The suitable diameter depends on your application and required breaking strength. Contact our team with your use case so we can recommend the appropriate size in 3-strand or 4-strand construction.'
      },
      {
        question: 'Can Tiger rope be supplied in coils or customized lengths?',
        answer: 'Yes, coil packaging, custom lengths, colours, and export labelling can be arranged based on product availability and bulk order quantities.'
      },
      {
        question: 'How can I get a quotation for Tiger rope?',
        answer: 'Share your required rope diameter, quantity, application, and destination country via WhatsApp, Gmail, or our quote form. Our team will send product specifications and export pricing.'
      }
    ],
    highlights: [
      '4 mm – 32 mm',
      '3-Strand & 4-Strand',
      'UV & Abrasion Resistant',
      'High-Vis Tiger Pattern',
      'Fishing · Marine · Mooring',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Fishing · Marine · Mooring · Cargo',
    packingSummary: 'Coils & Export-Standard Packaging',
    materialInfo: 'High-tenacity polypropylene (PP) split-film / Danline filament composite with UV stabilizers and high-contrast black marker tracers.',
    keyFeatures: [
      'High breaking strength for heavy-duty pulling and securing',
      '3-strand and 4-strand PP construction for balanced durability',
      'Excellent abrasion and wear resistance on rough surfaces',
      'UV- and weather-resistant for marine and industrial exposure',
      'Lightweight and easy to handle with high-visibility spiral pattern',
      'Available in 4 mm to 32 mm with custom export packing'
    ],
    benefits: [
      'Enhanced safety visibility on worksites through yellow-and-black contrast',
      'Prevents line slippage during heavy manual tie-downs and hauling',
      'Outlasts standard commercial lines in high-friction hauling duties'
    ],
    applications: [
      'Commercial fishing and offshore pot lines',
      'Shipping and marine vessel mooring',
      'Over-the-road trucking tie-downs and cargo securing',
      'Flatbed heavy machinery and equipment lashing',
      'Construction site perimeter cordons and barriers',
      'Port authority maintenance and dock utility',
      'Agricultural harvest hauling and load binding',
      'Timber lashing and heavy yard handling',
      'General heavy-duty industrial applications'
    ],
    commercialUses: [
      'Heavy freight transport & flatbed trucking companies',
      'Offshore and coastal commercial fishing fleets',
      'Civil construction and site safety contractors',
      'Port authority & international marine buyers'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'Polypropylene (PP) Split-Film & Danline' },
      { label: 'Construction', value: '3-Strand / 4-Strand' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Color Pattern', value: 'Yellow with Black Spiral Tracer' },
      { label: 'Buoyancy', value: 'Floats on Water (Sp. Gr. 0.91)' },
      { label: 'Abrasion Grade', value: 'Heavy Duty Commercial' }
    ],
    availableColors: ['Yellow with Black Tracers (Tiger Pattern)'],
    image: '/assets/aistudio/Alibaba4a7ca9d6a21cd1614cc841a0ad97002e_original_1c88d4fb.png',
    gallery: [
      '/assets/aistudio/Alibaba4a7ca9d6a21cd1614cc841a0ad97002e_original_1c88d4fb.png',
      '/assets/aistudio/IMG_20260819_152718.jpg_2e19e1c0.jpeg',
      '/assets/aistudio/IMG_20260819_152759.jpg_5cd6881e.jpeg'
    ],
    alt: 'Polypropylene Tiger Rope coils in yellow and black spiral pattern by OM POLYMERS'
  },
  {
    id: 'hdpe-tarpaulin',
    name: 'HDPE Tarpaulin',
    category: 'Tarpaulins',
    polymerType: 'Polyethylene (PE / HDPE)',
    seoHeadline: 'HDPE Polyethylene Tarpaulin Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: '100% Virgin Waterproof Laminated HDPE Tarpaulins (68 to 450 GSM) for Agriculture, Transport, Machinery & Construction.',
    shortDescription: 'Waterproof double-sided laminated HDPE tarpaulin (68 to 450 GSM, 8×8 to 15×15 weave) built to protect goods from rain, dust, and sunlight.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable HDPE Polyethylene Tarpaulin Manufacturer and Exporter in India, supplying waterproof laminated sheets designed to protect goods, crops, machinery, and cargo from rain, dust, moisture, and sunlight. Manufactured from 100% pure virgin HDPE woven fabric laminated on both sides with 100% pure virgin LDPE, our tarpaulins deliver strong tear resistance, reliable waterproofing, and lasting outdoor performance.',
      'Available across a wide GSM range from 68 to 450 g/sqm (or as per customer requirements), these tarpaulins come in multiple weave densities including 8×8, 9×9, 10×10, 11×11, 12×12, 13×13, 14×14, and 15×15 with strong warp and weft weaving. Heat-sealed seams, reinforced edges, and eyelets support secure, tight coverage during storage and transit.',
      'Offered in regular colours like black, blue, yellow, and orange as well as white, silver, green, or custom shades, OM POLYMERS serves agricultural buyers, fleet operators, builders, warehouses, distributors, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable HDPE Polyethylene Tarpaulin Manufacturer and Exporter in India, supplying waterproof laminated sheets designed to protect goods, crops, machinery, and cargo from rain, dust, moisture, and sunlight. Manufactured from 100% pure virgin HDPE woven fabric laminated on both sides with 100% pure virgin LDPE, our tarpaulins deliver strong tear resistance, reliable waterproofing, and lasting outdoor performance. Available across a wide GSM range from 68 to 450 g/sqm (or as per customer requirements), these tarpaulins come in multiple weave densities including 8×8, 9×9, 10×10, 11×11, 12×12, 13×13, 14×14, and 15×15 with strong warp and weft weaving. Heat-sealed seams, reinforced edges, and eyelets support secure, tight coverage during storage and transit. Offered in regular colours like black, blue, yellow, and orange as well as white, silver, green, or custom shades, OM POLYMERS serves agricultural buyers, fleet operators, builders, warehouses, distributors, and international importers.',
    detailedFeatures: [
      {
        title: '100% Waterproof Protection',
        description: 'Virgin HDPE woven fabric laminated on both sides with virgin LDPE forms a dependable waterproof barrier that keeps goods, crops, machinery, and equipment dry during storage and transit.'
      },
      {
        title: 'UV-Resistant Outdoor Performance',
        description: 'UV stabilization helps protect the tarpaulin against harmful sunlight exposure, preventing premature cracking or fading during long outdoor service in harsh weather.'
      },
      {
        title: 'Wide GSM (68–450 GSM) & Weave Options',
        description: 'Manufactured from 68 to 450 g/sqm across 8×8, 9×9, 10×10, 11×11, 12×12, 13×13, 14×14, and 15×15 strong warp and weft weave sizes to suit light, medium, and heavy-duty protection.'
      },
      {
        title: 'High Durability & Weather Resistance',
        description: 'Built for heavy-duty use in rain, wind, sunlight, and tough outdoor conditions—supporting reliable multi-season protection across farms, highways, and industrial yards.'
      },
      {
        title: 'Lightweight, Flexible & Easy to Handle',
        description: 'Lightweight polyethylene design makes sheets convenient to spread, fold, install, transport, and store compactly compared to heavy traditional canvas covers.'
      },
      {
        title: 'Multipurpose Industrial & Farm Utility',
        description: 'Widely suitable for agricultural crop covers, open truck transit covers, greenhouse covering, machinery protection, construction site enclosures, and warehouse staging.'
      },
      {
        title: 'Easy Maintenance & Reusable Value',
        description: 'Simple to wipe clean and reuse repeatedly across seasons, delivering low maintenance requirements and cost-effective long-term protection for commercial buyers.'
      },
      {
        title: 'Secure Coverage & Custom Export Supply',
        description: 'Reinforced edges and tight coverage guard against dust, rain, and damage. Custom GSM, sheet sizes, weave densities, colours, packaging, and labelling are available for bulk orders.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      '100% pure virgin HDPE woven base with LDPE lamination',
      'Wide GSM range from 68 to 450 g/sqm',
      'Multiple weave sizes from 8×8 up to 15×15',
      'Waterproof, UV-resistant, and weatherproof durability',
      'Lightweight, flexible, washable, and reusable sheets',
      'Regular & custom colours including blue, yellow, orange, green & silver',
      'Custom GSM, dimensions, weave, packaging & labelling',
      'Reliable quality built for domestic and export buyers'
    ],
    closingSection: {
      heading: 'Your Reliable HDPE Tarpaulin Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we know that dependable waterproof protection safeguards harvests, cargo shipments, and valuable industrial equipment. Our objective is to manufacture strong, accurately graded HDPE tarpaulins built for demanding outdoor weather.',
        'If you are looking for a dependable HDPE Tarpaulin Manufacturer, Waterproof Sheet Supplier, or Laminated Tarpaulin Exporter in India, OM POLYMERS is ready to serve your requirements.',
        'Contact OM POLYMERS today for product details, GSM and weave specifications, custom sheet sizes, bulk orders, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'GSM', value: '68 to 450 GSM' },
      { label: 'Material', value: '100% Virgin HDPE with LDPE Lamination' },
      { label: 'Weave', value: '8×8 to 15×15' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom GSM, sizes, colours, weave, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is HDPE tarpaulin used for?',
        answer: 'HDPE tarpaulin is used for agriculture, machine covers, greenhouse applications, construction protection, and transportation. It protects goods, crops, and equipment from rain, dust, and sunlight.'
      },
      {
        question: 'What GSM options are available in HDPE tarpaulins?',
        answer: 'We manufacture HDPE tarpaulins in a wide GSM range from 68 to 450 g/sqm. Customized GSM options are also available as per customer requirements.'
      },
      {
        question: 'What weave sizes are available in HDPE tarpaulins?',
        answer: 'We offer HDPE tarpaulins in weave sizes ranging from 8×8 to 15×15, including 8×8, 9×9, 10×10, 11×11, 12×12, 13×13, 14×14, and 15×15.'
      },
      {
        question: 'What material is used to manufacture HDPE tarpaulins?',
        answer: 'Our HDPE tarpaulins are made from 100% pure virgin HDPE woven fabric, laminated on both sides with 100% pure virgin LDPE for superior strength and durability.'
      },
      {
        question: 'Are HDPE tarpaulins suitable for agricultural use?',
        answer: 'Yes, HDPE tarpaulins are widely used for covering agricultural products, grain stacks, crops, and materials. Different GSM options are available for various farming requirements.'
      },
      {
        question: 'Can HDPE tarpaulins be used as machine covers?',
        answer: 'Yes, HDPE tarpaulins are suitable for covering industrial machinery and equipment. The appropriate GSM depends on the required level of protection and application.'
      },
      {
        question: 'Are HDPE tarpaulins suitable for transportation and truck covers?',
        answer: 'Yes, HDPE tarpaulins are commonly used for covering and protecting goods during transportation. Different GSM and weave densities are available for fleet requirements.'
      },
      {
        question: 'Can I order HDPE tarpaulins in customized sizes and GSM?',
        answer: 'Yes, we offer customized GSM, sheet dimensions, weave, colours, packaging, and labelling as per customer requirements. Contact us with your specifications for a quotation.'
      }
    ],
    highlights: [
      '68 – 450 GSM',
      '8×8 to 15×15 Weave',
      '100% Waterproof',
      'UV & Weather Resistant',
      'Agriculture · Transport · Industrial',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Agriculture · Transport · Construction · Storage',
    packingSummary: 'Folded Sheets, Bundles & Export Packaging',
    materialInfo: '100% pure virgin HDPE woven fabric laminated on both sides with 100% pure virgin LDPE film and masterbatch UV stabilizers.',
    keyFeatures: [
      'Waterproof double-sided virgin LDPE lamination',
      'UV-resistant and weatherproof for tough outdoor conditions',
      'Wide 68 to 450 GSM range and 8×8 to 15×15 weave options',
      'Lightweight, flexible, and easy to fold or reuse',
      'Multipurpose protection for crops, trucks, machines & sites',
      'Custom sizes, colours, packaging, and labelling for export'
    ],
    benefits: [
      'Protects valuable grain, seeds, and fertilizer from rain damage during outdoor storage',
      'Eliminates cargo water damage on open flatbed trucks and container transports',
      'Lightweight and easily foldable for compact seasonal storage and quick redeployment'
    ],
    applications: [
      'Agricultural crop, grain, and seed storage covers',
      'Fodder stacks and sugarcane heap protection',
      'Truck, trailer, and cargo transit covers',
      'Greenhouse and nursery covering sheets',
      'Industrial machinery and equipment covers',
      'Construction concrete curing and site enclosures',
      'Temporary monsoon shelters and relief covers',
      'Warehouse raw material protection',
      'General-purpose dust, rain, and sunlight shielding'
    ],
    commercialUses: [
      'Agricultural mandis, grain storage & warehousing corporations',
      'Transport and logistics fleet operators',
      'Building contractors & infrastructure developers',
      'International wholesalers, relief & export buyers'
    ],
    technicalSpecs: [
      { label: 'Material', value: '100% Virgin HDPE with LDPE Lamination' },
      { label: 'GSM Range', value: '68 to 450 GSM' },
      { label: 'Weave Sizes', value: '8×8 to 15×15' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Waterproofing', value: '100% Waterproof Barrier' },
      { label: 'Eyelet Spacing', value: 'Approx. 1 meter intervals on reinforced edges' }
    ],
    availableColors: ['Blue', 'Black', 'Yellow', 'Orange', 'White', 'Silver', 'Green', 'Custom Colors'],
    image: '/assets/aistudio/IMG-20260801-WA0055.jpg_2d07c398.jpeg',
    gallery: [
      '/assets/aistudio/IMG-20260801-WA0055.jpg_2d07c398.jpeg',
      '/assets/aistudio/IMG-20260714-WA0069.jpg_863d1d7f.jpeg',
      '/assets/aistudio/IMG-20260714-WA0067.jpg_fc83e8da.jpeg',
      '/assets/aistudio/IMG-20260714-WA0073.jpg_e82d5b43.jpeg'
    ],
    alt: 'Heavy duty waterproof HDPE Tarpaulin sheets and rolls with reinforced eyelets by OM POLYMERS'
  },
  {
    id: 'polyester-rope',
    name: 'Polyester Rope',
    category: 'Ropes',
    polymerType: 'Polyester',
    seoHeadline: 'Polyester Rope Manufacturer & Exporter in India | OM POLYMERS',
    seoSubtitle: 'High-Tenacity, Low-Stretch Polyester Rope for Ship Mooring, Winches, Heavy Pulling & Industrial Rigging.',
    shortDescription: 'Low-stretch, high-tenacity polyester rope in 4 mm to 32 mm diameters (double braided & 3-strand) built for marine mooring, winches, and industrial rigging.',
    fullDescriptionParagraphs: [
      'OM POLYMERS is a reliable Polyester Rope Manufacturer and Exporter in India, offering high-tenacity, low-stretch polyester ropes designed for demanding marine mooring, winch handling, heavy pulling, and industrial rigging applications. Manufactured from 100% continuous filament polyester (PET) raw material, our rope provides steady load control, superior abrasion resistance, and long-lasting outdoor endurance.',
      'Available in diameters ranging from 4 mm to 32 mm in double-braided and 3-strand hawser constructions, our Polyester Rope retains full tensile strength both wet and dry while sinking cleanly in water (specific gravity 1.38). With a high melting point of approximately 260°C, it resists glazing and wear over metal winches, capstans, blocks, and chocks.',
      'With a focus on precision construction, consistent breaking performance, and customer satisfaction, OM POLYMERS serves shipping fleets, port services, crane operators, arborists, safety rigging specialists, and international importers.'
    ],
    fullDescription: 'OM POLYMERS is a reliable Polyester Rope Manufacturer and Exporter in India, offering high-tenacity, low-stretch polyester ropes designed for demanding marine mooring, winch handling, heavy pulling, and industrial rigging applications. Manufactured from 100% continuous filament polyester (PET) raw material, our rope provides steady load control, superior abrasion resistance, and long-lasting outdoor endurance. Available in diameters ranging from 4 mm to 32 mm in double-braided and 3-strand hawser constructions, our Polyester Rope retains full tensile strength both wet and dry while sinking cleanly in water (specific gravity 1.38). With a high melting point of approximately 260°C, it resists glazing and wear over metal winches, capstans, blocks, and chocks. With a focus on precision construction, consistent breaking performance, and customer satisfaction, OM POLYMERS serves shipping fleets, port services, crane operators, arborists, safety rigging specialists, and international importers.',
    detailedFeatures: [
      {
        title: 'Extremely Low Stretch Under Working Load',
        description: 'OM POLYMERS Polyester Rope offers low elongation (~12%–15% at break), giving steady, predictable tension control and helping minimize snap-back risk during heavy mooring and pulling.'
      },
      {
        title: 'Superior Hardware & Winch Abrasion Resistance',
        description: 'High-tenacity continuous PET filaments resist glazing, scuffing, and surface wear when run against steel chocks, capstans, winch drums, and pulley sheaves.'
      },
      {
        title: 'Outstanding UV & Outdoor Weather Stability',
        description: 'Polyester provides exceptional natural UV and outdoor weathering resistance among standard synthetic ropes, making it dependable for permanent rigging and sun-exposed installations.'
      },
      {
        title: '100% Tensile Strength Wet or Dry',
        description: 'Retains full breaking strength even when fully submerged while sinking cleanly in water (specific gravity 1.38), ideal for permanent dock lines and marine pendants.'
      },
      {
        title: 'High Thermal Resistance (~260°C Melting Point)',
        description: 'Elevated heat tolerance safeguards performance during high-friction winch operations, heavy lowering, and warm industrial environments.'
      },
      {
        title: 'Double-Braid & 3-Strand Constructions',
        description: 'Offered in flexible, torque-free double-braided and classic 3-strand hawser profiles from 4 mm to 32 mm diameters that hold a round cross-section under tension.'
      },
      {
        title: 'Built for Marine, Crane & Arborist Rigging',
        description: 'Trusted for commercial ship mooring, permanent dock lines, industrial crane winches, equipment pulling, flagpole halyards, safety lanyards, and tree-care rigging.'
      },
      {
        title: 'Export-Standard Packing & Bulk Supply',
        description: 'Supplied in coils or spools with export-standard packaging and custom diameters, colours, lengths, and labelling prepared for worldwide container shipments.'
      }
    ],
    whyChooseTitle: 'Why Choose OM POLYMERS?',
    whyChoosePoints: [
      '100% high-tenacity continuous filament polyester (PET)',
      'Low-stretch stability under sustained heavy tension',
      'Strong abrasion resistance against metal winches & chocks',
      'Top-tier UV and outdoor weathering resistance',
      'Full tensile strength retained whether wet or dry',
      'High melting point (~260°C) for friction-heavy jobs',
      'Double-braid and 3-strand options (4 mm to 32 mm)',
      'Custom lengths, colours, packaging, and export labelling'
    ],
    closingSection: {
      heading: 'Your Reliable Polyester Rope Supplier in India',
      paragraphs: [
        'At OM POLYMERS, we know that precision tension control, low stretch, and long outdoor life are vital for heavy marine and industrial rigging. Our objective is to manufacture dependable polyester ropes engineered for consistent, safe performance.',
        'If you are looking for a dependable Polyester Rope Manufacturer, Low-Stretch Marine Rope Supplier, or Industrial Rigging Rope Exporter in India, OM POLYMERS is ready to serve your business requirements.',
        'Contact OM POLYMERS today for product details, breaking strength specifications, bulk orders, customized constructions, and export enquiries.'
      ]
    },
    exportDetails: [
      { label: 'Product Origin', value: 'India' },
      { label: 'Packaging', value: 'Export-Standard Packaging' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Construction', value: 'Double Braided / 3-Strand Hawser' },
      { label: 'Material', value: '100% High-Tenacity Polyester (PET)' },
      { label: 'Minimum Order Quantity (MOQ)', value: '1 × 20ft Container / 1 × 40ft Container' },
      { label: 'Customization', value: 'Custom diameters, lengths, colours, packaging and labelling' },
      { label: 'Shipment', value: 'Sea Shipment / Air Freight' },
      { label: 'Port of Loading', value: 'Mundra Port, India' },
      { label: 'Incoterms', value: 'FOB / CIF' },
      { label: 'Export Markets', value: 'Worldwide' }
    ],
    faqs: [
      {
        question: 'What is Polyester Rope used for?',
        answer: 'Polyester rope is widely used for commercial ship mooring, yacht rigging, crane winches, heavy equipment pulling, flagpole halyards, safety lanyards, and arborist tree rigging.'
      },
      {
        question: 'What sizes and constructions are available?',
        answer: 'We manufacture polyester rope in diameters from 4 mm to 32 mm in both double-braided and 3-strand hawser constructions for marine and industrial applications.'
      },
      {
        question: 'Does Polyester Rope float or sink in water?',
        answer: 'Polyester has a specific gravity of 1.38, so it sinks in water. Unlike fibers that weaken when wet, it retains 100% of its tensile strength whether wet or dry.'
      },
      {
        question: 'Why choose Polyester Rope over PP or PE rope?',
        answer: 'Polyester offers much lower stretch under heavy load, higher UV endurance, superior abrasion resistance on metal winches, and a higher melting point (~260°C), making it ideal for permanent rigging and heavy tension.'
      },
      {
        question: 'Can I order Polyester Rope in bulk with custom colours and packaging?',
        answer: 'Yes, OM POLYMERS offers custom colours, coil lengths, spool packaging, and export-standard labelling for bulk and container orders.'
      },
      {
        question: 'How can I get a quotation for Polyester Rope?',
        answer: 'Share your required diameter, construction (double braid or 3-strand), colour, quantity, and destination port or country via WhatsApp, Gmail, or our quote form to receive specifications and pricing.'
      }
    ],
    highlights: [
      '4 mm – 32 mm',
      'Double Braid & 3-Strand',
      'Low Stretch (~12–15%)',
      'UV & Heat Resistant',
      'Marine · Winches · Rigging',
      'Bulk & Export Supply'
    ],
    sectorSummary: 'Marine · Winches · Industrial Rigging',
    packingSummary: 'Coils, Spools & Export-Standard Packaging',
    materialInfo: '100% high-tenacity continuous filament Polyester (PET) fibers. Sinks in water (specific gravity 1.38), high heat resistance with melting point of ~260°C.',
    keyFeatures: [
      'Extremely low elongation (stretch) under heavy working loads',
      'Superior abrasion resistance against metal chocks and winches',
      'Highest UV and weathering resistance among standard synthetic ropes',
      'Maintains 100% of tensile strength wet or dry',
      'High thermal resistance with melting point of 260°C',
      'Available in double-braid and 3-strand profiles with export packing'
    ],
    benefits: [
      'Prevents dangerous snap-back energy due to controlled, low elongation',
      'Delivers the longest operational service life in permanent outdoor installations',
      'Retains round cross-section under tension, running smoothly through blocks'
    ],
    applications: [
      'Commercial ship mooring and permanent dock pendants',
      'Yacht sheets, halyards, and marine running rigging',
      'Industrial crane winches and lifting utility lines',
      'Heavy equipment pulling and controlled towing',
      'Flagpole halyards and outdoor display lines',
      'Safety harness lanyards and fall-arrest rigging',
      'Arboriculture tree climbing lines',
      'Heavy limb lowering and forestry rigging',
      'Permanent sun-exposed architectural tie lines'
    ],
    commercialUses: [
      'Maritime shipping, shipbuilders, and marine port services',
      'Heavy manufacturing plants and industrial crane operations',
      'Arborist and tree care companies',
      'Safety equipment manufacturers & export buyers'
    ],
    technicalSpecs: [
      { label: 'Material', value: '100% High Tenacity Polyester (PET)' },
      { label: 'Construction', value: 'Double Braided / 3-Strand Hawser' },
      { label: 'Available Diameter', value: '4 mm to 32 mm' },
      { label: 'Specific Gravity', value: '1.38 (Sinks in water)' },
      { label: 'Elongation at Break', value: 'Low (~12% - 15%)' },
      { label: 'Melting Point', value: '260°C' }
    ],
    availableColors: ['Classic White with Navy Tracer', 'Solid Black', 'Navy Blue', 'Silver'],
    image: '/assets/images/products/polyester-rope.jpg',
    alt: 'High-tenacity double braided Polyester Marine Rope coil by OM POLYMERS'
  }
];
