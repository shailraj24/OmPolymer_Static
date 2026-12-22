export interface Product {
  id: string;
  name: string;
  category: 'Twines' | 'Ropes' | 'Tarpaulins';
  polymerType: 'Polyethylene (PE / HDPE)' | 'Polypropylene (PP)' | 'Polypropylene Multifilament' | 'Polyester';
  shortDescription: string;
  fullDescription: string;
  fullDescriptionParagraphs: string[];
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
  alt: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'pe-fishing-twine',
    name: 'PE Fishing Twine',
    category: 'Twines',
    polymerType: 'Polyethylene (PE / HDPE)',
    shortDescription: 'Virgin HDPE fishing twine made in Dhoraji, Gujarat in 0.75 mm to 4.0 mm diameters (3-ply to 30-ply) for strong knot grip, UV resistance, and saltwater durability.',
    fullDescriptionParagraphs: [
      'OM Polymer is a PE Fishing Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from 100% virgin high-density polyethylene (HDPE), twisted into uniform 3-strand and multi-ply constructions from 3-ply up to 30-ply in diameters from 0.75 mm to 4.0 mm. It is known for its strength, durability, and UV resistance, with a tight, smooth finish that resists abrasion, moisture, and marine chemicals.',
      'Because HDPE does not absorb water, the twine stays lightweight and keeps its strength and flexibility even when wet. That makes it a dependable choice for commercial fishing nets, net mending, aquaculture fish pens, sports netting, and greenhouse crop support. It is UV stabilized as standard, so it also holds up well through long hours of outdoor and coastal sun exposure.',
      'Backed by 13 years of manufacturing experience, we supply buyers for coastal, industrial, and bulk requirements. You can order it in ocean blue, dark green, fluorescent yellow, bright orange, natural white, or custom colors, packed in 100 g, 200 g, 500 g, or 1 kg spools, hanks, or custom packing. Custom diameters and ply options are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a PE Fishing Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from 100% virgin high-density polyethylene (HDPE), twisted into uniform 3-strand and multi-ply constructions from 3-ply up to 30-ply in diameters from 0.75 mm to 4.0 mm. It is known for its strength, durability, and UV resistance, with a tight, smooth finish that resists abrasion, moisture, and marine chemicals. Because HDPE does not absorb water, the twine stays lightweight and keeps its strength and flexibility even when wet. That makes it a dependable choice for commercial fishing nets, net mending, aquaculture fish pens, sports netting, and greenhouse crop support. It is UV stabilized as standard, so it also holds up well through long hours of outdoor and coastal sun exposure. Backed by 13 years of manufacturing experience, we supply buyers for coastal, industrial, and bulk requirements. You can order it in ocean blue, dark green, fluorescent yellow, bright orange, natural white, or custom colors, packed in 100 g, 200 g, 500 g, or 1 kg spools, hanks, or custom packing. Custom diameters and ply options are also available for bulk and export orders.',
    highlights: [
      '0.75 mm – 4.0 mm',
      '3-Ply to 30-Ply Twisted',
      'UV Resistant',
      'Floats in Water',
      'Fishing · Aquaculture · Outdoor',
      '13 Yrs Experience'
    ],
    sectorSummary: 'Fishing · Aquaculture · Outdoor',
    packingSummary: 'Spools (100g, 200g, 500g, 1kg), Hanks & Custom Packing',
    materialInfo: '100% virgin High-Density Polyethylene (HDPE) masterbatch with hindered amine light stabilizers (HALS) UV protection. Zero moisture absorption (0.01%), specific gravity ~0.95 (floats in water).',
    keyFeatures: [
      '100% Virgin High-Density Polyethylene (HDPE) construction',
      'Advanced UV stabilization prevents brittleness under relentless tropical sunlight',
      'Zero moisture absorption keeps netting lightweight during hauling',
      'Tight, uniform twist prevents strand opening and fraying under tension',
      'High knot strength and slip-resistant grip for secure net mending',
      'Resistant to marine rot, organic growth, mildew, and dilute industrial chemicals'
    ],
    benefits: [
      'Extends the operating life of commercial fishing nets, reducing replacement costs',
      'Lowers deck drag and hauling power by staying light and water-free',
      'Maintains consistent mesh dimensions under sustained sea currents',
      'Smooth hand feel allows faster net weaving and on-boat mending'
    ],
    applications: [
      'Commercial fishing nets (trawl nets, gill nets, purse seines, cast nets)',
      'Net repair, mending, and routine maritime maintenance',
      'Aquaculture fish pen fabrication and perimeter retention cages',
      'Sports goal netting, cricket practice nets, and cargo safety netting',
      'Horticultural climbing crop supports and greenhouse trellising'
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
      { label: 'Diameter Range', value: '0.75 mm to 4.0 mm' },
      { label: 'Ply Options', value: '3-ply, 6-ply, 9-ply, 12-ply, 15-ply up to 30-ply' },
      { label: 'Packaging', value: 'Spools (100g, 200g, 500g, 1kg) or Hanks' },
      { label: 'Buoyancy', value: 'Positive (Floats in water)' },
      { label: 'UV Resistance', value: 'High (HALS UV Stabilized)' }
    ],
    availableColors: ['Ocean Blue', 'Dark Green', 'Fluorescent Yellow', 'Bright Orange', 'Natural White'],
    image: '/assets/images/products/pe-fishing-twine.jpg',
    alt: 'High-tenacity PE Fishing Twine on spool manufactured by OM Polymer Gujarat'
  },
  {
    id: 'pe-twisted-twine',
    name: 'PE Twisted Twine',
    category: 'Twines',
    polymerType: 'Polyethylene (PE / HDPE)',
    shortDescription: 'Balanced-twist polyethylene twine in 1.0 mm to 5.0 mm thickness for reliable tying, packaging, agriculture, and all-weather outdoor use.',
    fullDescriptionParagraphs: [
      'OM Polymer is a PE Twisted Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from virgin polyethylene and HDPE blends, formed into a balanced S-twist or Z-twist construction in thicknesses from 1.0 mm to 5.0 mm. It is known for its tensile strength, clean finish, and knot security, with a smooth surface that resists unraveling, moisture, oils, and soil microorganisms.',
      'Because polyethylene does not absorb water, the twine maintains consistent length, flexibility, and holding strength through rain, heat, and humid storage. That makes it a dependable choice for crop tying, vineyard support, carton binding, pallet bundling, and construction line marking. It is UV stabilized for reliable performance during continuous open-field and outdoor use.',
      'With 13 years of manufacturing experience, we supply buyers across agriculture, logistics, and building trades. You can order it in bright orange, industrial blue, yellow, white, black, or custom colors, packed in cylindrical coils, spools, bundles, or custom packing. Custom thicknesses and roll weights are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a PE Twisted Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from virgin polyethylene and HDPE blends, formed into a balanced S-twist or Z-twist construction in thicknesses from 1.0 mm to 5.0 mm. It is known for its tensile strength, clean finish, and knot security, with a smooth surface that resists unraveling, moisture, oils, and soil microorganisms. Because polyethylene does not absorb water, the twine maintains consistent length, flexibility, and holding strength through rain, heat, and humid storage. That makes it a dependable choice for crop tying, vineyard support, carton binding, pallet bundling, and construction line marking. It is UV stabilized for reliable performance during continuous open-field and outdoor use. With 13 years of manufacturing experience, we supply buyers across agriculture, logistics, and building trades. You can order it in bright orange, industrial blue, yellow, white, black, or custom colors, packed in cylindrical coils, spools, bundles, or custom packing. Custom thicknesses and roll weights are also available for bulk and export orders.',
    highlights: [
      '1.0 mm – 5.0 mm',
      'Balanced S/Z Twist',
      'UV Resistant',
      'High Knot Security',
      'Agriculture · Packaging · Site Use',
      'Custom Bulk Orders'
    ],
    sectorSummary: 'Agriculture · Packaging · Construction',
    packingSummary: 'Cylindrical Coils, Spools, Bundles & Custom Packing',
    materialInfo: 'Formulated with virgin Polyethylene and HDPE blends, offering high tensile tenacity with balanced elongation to absorb impact shock without sudden snapping.',
    keyFeatures: [
      'Precision-engineered balanced twist prevents kinking and back-twisting',
      'UV-treated for continuous open-field and outdoor storage reliability',
      'Excellent resistance to moisture, oils, acids, and soil microorganisms',
      'Consistent diameter and runnage for predictable bundling costs',
      'Smooth surface minimizes friction against hands and automated dispensers'
    ],
    benefits: [
      'High runnage per kilogram ensures cost-effective industrial packing',
      'Reliable tensile performance reduces breakage during tight bundling',
      'All-weather resilience prevents degradation in monsoon and high-heat conditions'
    ],
    applications: [
      'Agricultural crop tying, banana bunch staking, and vineyard support',
      'Industrial carton binding, pallet bundling, and general cargo lashing',
      'Construction line marking, bricklaying guides, and site demarcation',
      'Household, hardware, and commercial retail packaging cordage'
    ],
    commercialUses: [
      'Commercial agriculture & horticulture farms',
      'Logistics, courier, and wholesale packaging hubs',
      'Building contractors & masonry supplies',
      'Export cargo staging centers'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'Virgin Polyethylene (PE)' },
      { label: 'Twist Direction', value: 'S-Twist / Z-Twist Balanced' },
      { label: 'Thickness Range', value: '1.0 mm to 5.0 mm' },
      { label: 'Package Type', value: 'Cylindrical Coils, Spools, and Bundles' },
      { label: 'Moisture Regain', value: '< 0.05% (Non-hygroscopic)' },
      { label: 'Melting Point', value: '130°C - 135°C' }
    ],
    availableColors: ['Bright Orange', 'Industrial Blue', 'Yellow', 'White', 'Black'],
    image: '/assets/images/products/pe-twisted-twine.jpg',
    alt: 'PE Twisted Twine coil and spool by OM Polymer'
  },
  {
    id: 'polyethylene-rope',
    name: 'Polyethylene (PE) Rope',
    category: 'Ropes',
    polymerType: 'Polyethylene (PE / HDPE)',
    shortDescription: 'Floating 3-strand and 4-strand HDPE rope in 4 mm to 28 mm diameters with UV stabilization, moisture resistance, and lasting strength.',
    fullDescriptionParagraphs: [
      'OM Polymer is a Polyethylene (PE) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% virgin high-density polyethylene monofilament strands, twisted into a 3-strand or 4-strand hawser-laid construction in diameters from 4 mm to 28 mm. It is known for its strength, durability, and UV resistance, with a smooth, firm surface that resists abrasion, moisture, and chemicals.',
      'Because HDPE does not absorb water, the rope floats naturally and keeps its strength and flexibility even when wet. That makes it a dependable choice for fishing nets, boat mooring, agricultural fencing, greenhouse support, and industrial tie-downs. It is UV stabilized as standard, so it also holds up well through long outdoor and marine use.',
      'With 13 years of manufacturing experience, we supply buyers across marine, farming, and industrial sectors. You can order it in vibrant yellow, ocean blue, emerald green, orange, white, or custom colors, packed in 100 m, 200 m, and 300 m coils or custom packing. Custom diameters and lengths are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a Polyethylene (PE) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% virgin high-density polyethylene monofilament strands, twisted into a 3-strand or 4-strand hawser-laid construction in diameters from 4 mm to 28 mm. It is known for its strength, durability, and UV resistance, with a smooth, firm surface that resists abrasion, moisture, and chemicals. Because HDPE does not absorb water, the rope floats naturally and keeps its strength and flexibility even when wet. That makes it a dependable choice for fishing nets, boat mooring, agricultural fencing, greenhouse support, and industrial tie-downs. It is UV stabilized as standard, so it also holds up well through long outdoor and marine use. With 13 years of manufacturing experience, we supply buyers across marine, farming, and industrial sectors. You can order it in vibrant yellow, ocean blue, emerald green, orange, white, or custom colors, packed in 100 m, 200 m, and 300 m coils or custom packing. Custom diameters and lengths are also available for bulk and export orders.',
    highlights: [
      '4 mm – 28 mm',
      '3 Strand & 4 Strand',
      'UV Resistant',
      'Floats on Water',
      'Marine · Agriculture · Industrial',
      'Custom Bulk Orders'
    ],
    sectorSummary: 'Marine · Fishing · Industrial',
    packingSummary: '100m, 200m, 300m Coils & Custom Packing',
    materialInfo: '100% virgin High-Density Polyethylene monofilament yarns, extruded with thermal and UV stabilizer masterbatch.',
    keyFeatures: [
      'Positive buoyancy – floats continuously on freshwater and seawater',
      'Does not absorb water; zero loss of breaking strength when wet',
      'Resistant to rot, mildew, fungi, acids, alkalis, and petroleum products',
      'Smooth handling with low friction coefficient',
      'Easily spliced using standard marine 3-strand techniques',
      'UV stabilized for prolonged exterior sun exposure'
    ],
    benefits: [
      'Prevents fouling on propellers and underwater obstacles due to positive float',
      'Lightweight construction reduces crew fatigue during marine line handling',
      'Long operational lifespan even in harsh coastal environments'
    ],
    applications: [
      'Marine docking, auxiliary mooring lines, and anchor warps',
      'Commercial fishing vessel rigging, purse seine floating lines',
      'Agricultural fencing, animal tethering, and crop protection netting support',
      'Industrial utility, truck tie-downs, and boundary cordons'
    ],
    commercialUses: [
      'Shipping and port operations',
      'Fishing vessel fleet operators',
      'Agricultural and farming cooperatives',
      'Heavy transport and logistics haulers'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'High Density Polyethylene (HDPE)' },
      { label: 'Construction', value: '3-Strand & 4-Strand Hawser Laid' },
      { label: 'Diameter Range', value: '4 mm to 28 mm' },
      { label: 'Standard Length', value: '100m, 200m, 300m coils' },
      { label: 'Specific Gravity', value: '0.95 (Floats)' },
      { label: 'Elongation at Break', value: 'Approx. 20% - 25%' }
    ],
    availableColors: ['Vibrant Yellow', 'Ocean Blue', 'Emerald Green', 'Orange', 'White'],
    image: '/assets/images/products/polyethylene-rope.jpg',
    alt: 'Polyethylene PE Rope coil in vibrant yellow manufactured by OM Polymer'
  },
  {
    id: 'polypropylene-rope',
    name: 'Polypropylene (PP) Rope',
    category: 'Ropes',
    polymerType: 'Polypropylene (PP)',
    shortDescription: 'Lightweight, high-strength 3-strand PP rope in 4 mm to 32 mm diameters built for cargo lashing, construction safety, and harbor utility.',
    fullDescriptionParagraphs: [
      'OM Polymer is a Polypropylene (PP) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% high-tenacity polypropylene granules processed into durable twisted split-film or monofilament tapes, in diameters from 4 mm to 32 mm. It is known for its strong weight-to-strength ratio, chemical resistance, and lasting durability, with a firm, easy-to-handle finish.',
      'Because polypropylene does not absorb water, the rope floats naturally (specific gravity 0.91) and will not rot, shrink, or stiffen in wet weather. That makes it a dependable choice for truck cargo lashing, trailer tarp tie-downs, construction safety barriers, harbor towing, and farm utility. It is UV stabilized as standard, so it performs reliably through prolonged outdoor exposure.',
      'Backed by 13 years of manufacturing experience, we supply buyers across transport, construction, and marine distribution. You can order it in royal blue, bright yellow, signal red, green, black, white, or custom colors, packed in 100 m and 220 m coils or custom packing. Custom diameters and coil lengths are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a Polypropylene (PP) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% high-tenacity polypropylene granules processed into durable twisted split-film or monofilament tapes, in diameters from 4 mm to 32 mm. It is known for its strong weight-to-strength ratio, chemical resistance, and lasting durability, with a firm, easy-to-handle finish. Because polypropylene does not absorb water, the rope floats naturally (specific gravity 0.91) and will not rot, shrink, or stiffen in wet weather. That makes it a dependable choice for truck cargo lashing, trailer tarp tie-downs, construction safety barriers, harbor towing, and farm utility. It is UV stabilized as standard, so it performs reliably through prolonged outdoor exposure. Backed by 13 years of manufacturing experience, we supply buyers across transport, construction, and marine distribution. You can order it in royal blue, bright yellow, signal red, green, black, white, or custom colors, packed in 100 m and 220 m coils or custom packing. Custom diameters and coil lengths are also available for bulk and export orders.',
    highlights: [
      '4 mm – 32 mm',
      '3 Strand Twisted',
      'UV Resistant',
      'Lightweight & Floats',
      'Transport · Construction · Marine',
      'Custom Coil Lengths'
    ],
    sectorSummary: 'Transport · Construction · Marine',
    packingSummary: '100m, 220m Coils & Custom Packing',
    materialInfo: 'High-tenacity Polypropylene (PP) homopolymer with antioxidants and UV protective compounds.',
    keyFeatures: [
      'Ultra-lightweight with specific gravity of 0.91 (floats effortlessly)',
      'Impermeable to water; preserves strength and diameter in all weather',
      'High dielectric resistance (does not conduct electricity)',
      'Excellent resistance to harsh chemical washes, acids, and solvents',
      'High shock absorption capability with controlled elongation'
    ],
    benefits: [
      'Cost-effective alternative to heavy natural fiber and nylon cordage',
      'Does not stiffen, shrink, or freeze when exposed to moisture and cold',
      'Easy to store and handle without rot or mildew concerns'
    ],
    applications: [
      'Commercial trucking, trailer tarp tie-downs, and cargo securing',
      'Construction safety barriers, hoist utility, and scaffolding ties',
      'Marine harbor towing, pontoon lines, and buoyancy markers',
      'Agricultural crop bundling and livestock utility'
    ],
    commercialUses: [
      'Transportation & overland logistics companies',
      'General civil engineering and construction contractors',
      'Marine ship chandlers and dock operators',
      'Wholesale hardware distribution networks'
    ],
    technicalSpecs: [
      { label: 'Composition', value: '100% Polypropylene (PP)' },
      { label: 'Structure', value: '3-Strand Twisted / Film Tape' },
      { label: 'Diameter Range', value: '4 mm to 32 mm' },
      { label: 'Coil Dimensions', value: '100m, 220m (custom coils on order)' },
      { label: 'Specific Gravity', value: '0.91 (Floats)' },
      { label: 'Melting Temperature', value: '165°C' }
    ],
    availableColors: ['Royal Blue', 'Bright Yellow', 'Signal Red', 'Green', 'Black', 'White'],
    image: '/assets/images/products/polypropylene-rope.jpg',
    alt: 'Polypropylene PP 3-strand blue rope coil by OM Polymer Gujarat'
  },
  {
    id: 'baler-twine',
    name: 'Baler Twine',
    category: 'Twines',
    polymerType: 'Polypropylene (PP)',
    shortDescription: 'High-tenacity fibrillated PP baler twine from 12,000 to 70,000 denier for tight knot security, smooth baler feeding, and outdoor bale storage.',
    fullDescriptionParagraphs: [
      'OM Polymer is an Agricultural Baler Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from high-tenacity fibrillated polypropylene film, precisely calibrated from 12,000 to 70,000 denier for round balers, square balers, and heavy compaction machines. It is known for its uniform thickness, strong knot holding, and reliable durability without shredding or jamming inside automatic knotters.',
      'Because polypropylene resists moisture, rot, and soil microbes, the twine holds bales tightly through field handling, transport vibration, and seasonal outdoor stacking. That makes it a dependable choice for hay, straw, silage, alfalfa, sugarcane residue, and industrial recycling bales. It is UV stabilized as standard to endure intense open-field sunlight.',
      'With 13 years of manufacturing experience, we supply farmers, harvesting contractors, and recycling units across domestic and export markets. You can order it in high-vis orange, industrial blue, bright yellow, natural white, or custom colors, packed in 5 kg to 10 kg inside-feed spools or custom packing. Custom denier and runnage specifications are also available for bulk orders.'
    ],
    fullDescription: 'OM Polymer is an Agricultural Baler Twine manufacturer and supplier based in Dhoraji, Gujarat. We make this twine from high-tenacity fibrillated polypropylene film, precisely calibrated from 12,000 to 70,000 denier for round balers, square balers, and heavy compaction machines. It is known for its uniform thickness, strong knot holding, and reliable durability without shredding or jamming inside automatic knotters. Because polypropylene resists moisture, rot, and soil microbes, the twine holds bales tightly through field handling, transport vibration, and seasonal outdoor stacking. That makes it a dependable choice for hay, straw, silage, alfalfa, sugarcane residue, and industrial recycling bales. It is UV stabilized as standard to endure intense open-field sunlight. With 13 years of manufacturing experience, we supply farmers, harvesting contractors, and recycling units across domestic and export markets. You can order it in high-vis orange, industrial blue, bright yellow, natural white, or custom colors, packed in 5 kg to 10 kg inside-feed spools or custom packing. Custom denier and runnage specifications are also available for bulk orders.',
    highlights: [
      '12,000 – 70,000 Denier',
      'Fibrillated Twisted Tape',
      'UV Stabilized',
      'High Knot Strength',
      'Agriculture · Baling · Recycling',
      '5 kg – 10 kg Spools'
    ],
    sectorSummary: 'Agriculture · Baling · Recycling',
    packingSummary: 'Inside-Feed Spools (5 kg – 10 kg) & Custom Packing',
    materialInfo: 'High-tenacity fibrillated Polypropylene (PP) with enhanced UV stabilizers formulated for prolonged agricultural solar exposure.',
    keyFeatures: [
      'High knot tenacity designed for heavy mechanical knotter systems',
      'Fibrillated tape structure delivers superior inter-fiber friction for nonslip knots',
      'UV-stabilized formula withstands direct summer sunlight in open fields',
      'Uniform thickness and consistent denier prevent baler jam-ups',
      'Unwinds smoothly to the very last meter from inside-feed spools'
    ],
    benefits: [
      'Eliminates bale bursts during high-speed field baling and hauling',
      'Reduces machinery downtime and wear on automated knotters',
      'Protects harvested biomass, fodder, and straw throughout seasonal storage'
    ],
    applications: [
      'Hay, straw, silage, and alfalfa baling (round & square balers)',
      'Sugarcane trash and biomass crop residue packaging',
      'Industrial recycling bale binding (corrugated cardboard, plastic waste)',
      'Heavy nursery tree root ball bundling and horticultural tying'
    ],
    commercialUses: [
      'Commercial grain, dairy, and livestock farming operations',
      'Agricultural contract baling and harvesting services',
      'Industrial recycling plants and scrap bundling yards',
      'Agricultural equipment and supply retailers'
    ],
    technicalSpecs: [
      { label: 'Polymer', value: 'High Tenacity Polypropylene' },
      { label: 'Form', value: 'Fibrillated Twisted Tape' },
      { label: 'Denier Range', value: '12,000 to 70,000 Denier' },
      { label: 'Runnage (m/kg)', value: '120 m/kg to 750 m/kg depending on grade' },
      { label: 'Knot Strength', value: 'Calibrated for heavy baler knotters' },
      { label: 'Spool Type', value: 'Inside-feed cylindrical tube (5 kg - 10 kg)' }
    ],
    availableColors: ['High-Vis Orange', 'Industrial Blue', 'Bright Yellow', 'Natural White'],
    image: '/assets/images/products/baler-twine.jpg',
    alt: 'Agricultural Polypropylene Baler Twine spool by OM Polymer'
  },
  {
    id: 'ppmf-rope',
    name: 'Polypropylene Multifilament Rope (PPMF)',
    category: 'Ropes',
    polymerType: 'Polypropylene Multifilament',
    shortDescription: 'Soft, silky PPMF rope in 4 mm to 24 mm diameters combining continuous multifilament comfort, easy knotting, and zero water absorption.',
    fullDescriptionParagraphs: [
      'OM Polymer is a Polypropylene Multifilament (PPMF) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% continuous filament polypropylene (FDY) yarns, constructed in 3-strand twisted or 8/16-plait braided profiles in diameters from 4 mm to 24 mm. It is known for its soft, supple hand feel, high strength, and smooth surface that resists abrasion, mildew, and chemical corrosion.',
      'Because polypropylene does not absorb water, the rope floats lightly and never hardens or stiffens after getting wet. That makes it a dependable choice for telecom conduit pull lines, yacht and fender lines, livestock leads, hoist draw cords, and commercial barrier ropes. It handles effortlessly over pulleys and hands, making frequent tying and untying quick and comfortable.',
      'With 13 years of manufacturing experience, we supply buyers across telecom, marine, equestrian, and industrial sectors. You can order it in pure white, deep black, navy blue, silver gray, crimson red, or custom colors, packed in coils, spools, or custom packing. Custom diameters and braided constructions are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a Polypropylene Multifilament (PPMF) Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% continuous filament polypropylene (FDY) yarns, constructed in 3-strand twisted or 8/16-plait braided profiles in diameters from 4 mm to 24 mm. It is known for its soft, supple hand feel, high strength, and smooth surface that resists abrasion, mildew, and chemical corrosion. Because polypropylene does not absorb water, the rope floats lightly and never hardens or stiffens after getting wet. That makes it a dependable choice for telecom conduit pull lines, yacht and fender lines, livestock leads, hoist draw cords, and commercial barrier ropes. It handles effortlessly over pulleys and hands, making frequent tying and untying quick and comfortable. With 13 years of manufacturing experience, we supply buyers across telecom, marine, equestrian, and industrial sectors. You can order it in pure white, deep black, navy blue, silver gray, crimson red, or custom colors, packed in coils, spools, or custom packing. Custom diameters and braided constructions are also available for bulk and export orders.',
    highlights: [
      '4 mm – 24 mm',
      'Twisted & 8/16-Plait',
      'Soft & Flexible',
      'Zero Water Uptake',
      'Telecom · Marine · Livestock',
      'Custom Colors & Packing'
    ],
    sectorSummary: 'Telecom · Marine · Livestock',
    packingSummary: 'Coils, Spools & Custom Packing',
    materialInfo: '100% continuous Polypropylene Multifilament (FDY) yarns with micro-fiber filament matrix.',
    keyFeatures: [
      'Exceptionally soft, silky hand feel; gentle on hands and delicate surfaces',
      'Does not harden, crack, or stiffen even after prolonged water contact',
      'Positive buoyancy (floats on water without taking on moisture weight)',
      'Supple flexibility enables rapid, secure knotting and effortless unknotting',
      'High resistance to mildew, bacterial growth, and chemical corrosion'
    ],
    benefits: [
      'Drastically reduces hand fatigue and abrasions during frequent manual handling',
      'Smooth outer jacket passes cleanly through conduits, blocks, and sheaves',
      'Maintains clean aesthetic presentation for consumer and industrial applications'
    ],
    applications: [
      'Telecommunication cable pull line and conduit draw lines',
      'Pleasure craft mooring, fender lines, and leisure marine utility',
      'Equestrian leads, halter ropes, and livestock handling',
      'Industrial hoist draw lines, curtain cords, and staging utility',
      'Safety guide lines and barrier ropes in commercial facilities'
    ],
    commercialUses: [
      'Telecom infrastructure contractors & utility providers',
      'Leisure marine, yacht clubs, and boat marinas',
      'Equestrian facilities and veterinary supply distributors',
      'Commercial stagecraft and theater rigging'
    ],
    technicalSpecs: [
      { label: 'Yarn Type', value: '100% PP Multifilament (FDY)' },
      { label: 'Construction', value: '3-Strand Twisted or 8/16-Plait Braided' },
      { label: 'Diameter Range', value: '4 mm to 24 mm' },
      { label: 'Specific Gravity', value: '0.91 (Positive Buoyancy)' },
      { label: 'Water Absorption', value: '0% (Non-hygroscopic)' },
      { label: 'Hand Feel', value: 'Silky, Soft, Supple' }
    ],
    availableColors: ['Pure White', 'Deep Black', 'Navy Blue', 'Silver Gray', 'Crimson Red'],
    image: '/assets/images/products/ppmf-rope.jpg',
    alt: 'Smooth white Polypropylene Multifilament PPMF Rope coil by OM Polymer'
  },
  {
    id: 'polypropylene-tiger-rope',
    name: 'Polypropylene Tiger Rope',
    category: 'Ropes',
    polymerType: 'Polypropylene (PP)',
    shortDescription: 'High-visibility yellow-and-black striped 3-strand PP rope in 6 mm to 28 mm diameters engineered for strong grip and heavy abrasion.',
    fullDescriptionParagraphs: [
      'OM Polymer is a Polypropylene Tiger Rope manufacturer and supplier based in Dhoraji, Gujarat. Also known as Danline or Tiger Line, we make this rope from high-tenacity polypropylene split-film and monofilament fibers, twisted into a rugged 3-strand construction in diameters from 6 mm to 28 mm. It is known for its high-visibility yellow-and-black spiral pattern, firm grip, and heavy-duty abrasion resistance against rough docks, asphalt, and cargo beds.',
      'Because polypropylene does not absorb water, the rope floats naturally and maintains reliable slip-proof handling in wet, oily, or demanding outdoor conditions. That makes it a dependable choice for flatbed truck tie-downs, marine mooring, lobster and crab pot marker lines, construction safety cordons, and harvest hauling. It is UV stabilized as standard, so it resists rot, grease, and long sun exposure.',
      'With 13 years of manufacturing experience, we supply buyers across freight transport, offshore fishing, and construction sectors. You can order it in the classic yellow with black spiral tracer or custom marker combinations, packed in coils or custom packing. Custom diameters and coil lengths are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a Polypropylene Tiger Rope manufacturer and supplier based in Dhoraji, Gujarat. Also known as Danline or Tiger Line, we make this rope from high-tenacity polypropylene split-film and monofilament fibers, twisted into a rugged 3-strand construction in diameters from 6 mm to 28 mm. It is known for its high-visibility yellow-and-black spiral pattern, firm grip, and heavy-duty abrasion resistance against rough docks, asphalt, and cargo beds. Because polypropylene does not absorb water, the rope floats naturally and maintains reliable slip-proof handling in wet, oily, or demanding outdoor conditions. That makes it a dependable choice for flatbed truck tie-downs, marine mooring, lobster and crab pot marker lines, construction safety cordons, and harvest hauling. It is UV stabilized as standard, so it resists rot, grease, and long sun exposure. With 13 years of manufacturing experience, we supply buyers across freight transport, offshore fishing, and construction sectors. You can order it in the classic yellow with black spiral tracer or custom marker combinations, packed in coils or custom packing. Custom diameters and coil lengths are also available for bulk and export orders.',
    highlights: [
      '6 mm – 28 mm',
      '3 Strand Regular Lay',
      'High-Vis Grip',
      'Heavy-Duty Abrasion',
      'Transport · Fishing · Construction',
      'Custom Bulk Orders'
    ],
    sectorSummary: 'Transport · Fishing · Construction',
    packingSummary: 'Coils & Custom Packing',
    materialInfo: 'High-tenacity polypropylene Danline / split-film composite with UV stabilizers and high-contrast carbon black marker tracers.',
    keyFeatures: [
      'High-contrast yellow and black pattern for instant safety visibility',
      'Rugged, high-friction surface provides firm grip with or without gloves',
      'Superior abrasion resistance against rough dock edges and cargo beds',
      'Floats on water (specific gravity 0.91) and will not absorb moisture',
      'Unaffected by rot, marine borers, oil, grease, or mild acids'
    ],
    benefits: [
      'Enhanced safety compliance on worksites through high-visibility marking',
      'Prevents line slippage during heavy manual tie-downs and hauling',
      'Outlasts standard commercial lines in high-friction hauling duties'
    ],
    applications: [
      'Commercial marine mooring, lobster and crab pot marker lines',
      'Over-the-road trucking tie-downs and heavy machinery cargo securing',
      'Construction site perimeter cordons and danger zone barrier lines',
      'Agricultural harvest hauling and timber lashing'
    ],
    commercialUses: [
      'Heavy freight transport & flatbed trucking companies',
      'Offshore and coastal pot fishing fleets',
      'Civil construction and site safety contractors',
      'Port authority maintenance teams'
    ],
    technicalSpecs: [
      { label: 'Material', value: 'PP Split-Film & Danline Filament' },
      { label: 'Strand Geometry', value: '3-Strand Regular Lay' },
      { label: 'Diameter Range', value: '6 mm to 28 mm' },
      { label: 'Color Pattern', value: 'Yellow with Black Spiral Tracer' },
      { label: 'Buoyancy', value: 'Floats on Water (Sp. Gr. 0.91)' },
      { label: 'Abrasion Grade', value: 'Heavy Duty Commercial' }
    ],
    availableColors: ['Yellow with Black Tracers (Tiger Pattern)'],
    image: '/assets/images/products/polypropylene-tiger-rope.jpg',
    alt: 'Polypropylene Tiger Rope with yellow and black spiral pattern by OM Polymer'
  },
  {
    id: 'hdpe-tarpaulin',
    name: 'HDPE Tarpaulin',
    category: 'Tarpaulins',
    polymerType: 'Polyethylene (PE / HDPE)',
    shortDescription: '100% waterproof double-sided laminated HDPE woven tarpaulin from 90 GSM to 400 GSM with reinforced hems and rustproof eyelets.',
    fullDescriptionParagraphs: [
      'OM Polymer is an HDPE Tarpaulin manufacturer and supplier based in Dhoraji, Gujarat. We make these sheets from high-tensile woven HDPE base fabric laminated on both sides with durable LDPE coating, in weights from 90 GSM to 400 GSM. Each tarpaulin is heat-sealed with reinforced rope hems and rustproof eyelets roughly every meter, known for its waterproofing, tear resistance, and UV durability.',
      'Because the multi-layer polyethylene lamination blocks rain, wind, dust, and mildew completely, the tarpaulin protects valuable goods through monsoon seasons and harsh transit. That makes it a dependable choice for grain and crop covers, open flatbed truck covers, construction curing enclosures, temporary shelters, and machinery storage. It is UV stabilized as standard to resist sun cracking, peeling, and fading outdoors.',
      'With 13 years of manufacturing experience, we supply buyers across agriculture, transport, warehousing, and infrastructure sectors. You can order it in ocean blue/silver, olive green/dark green, yellow/black, silver/black, or custom colors, folded and packed neatly for transport. Custom sheet sizes, GSM grades, and export packing are also available for bulk orders.'
    ],
    fullDescription: 'OM Polymer is an HDPE Tarpaulin manufacturer and supplier based in Dhoraji, Gujarat. We make these sheets from high-tensile woven HDPE base fabric laminated on both sides with durable LDPE coating, in weights from 90 GSM to 400 GSM. Each tarpaulin is heat-sealed with reinforced rope hems and rustproof eyelets roughly every meter, known for its waterproofing, tear resistance, and UV durability. Because the multi-layer polyethylene lamination blocks rain, wind, dust, and mildew completely, the tarpaulin protects valuable goods through monsoon seasons and harsh transit. That makes it a dependable choice for grain and crop covers, open flatbed truck covers, construction curing enclosures, temporary shelters, and machinery storage. It is UV stabilized as standard to resist sun cracking, peeling, and fading outdoors. With 13 years of manufacturing experience, we supply buyers across agriculture, transport, warehousing, and infrastructure sectors. You can order it in ocean blue/silver, olive green/dark green, yellow/black, silver/black, or custom colors, folded and packed neatly for transport. Custom sheet sizes, GSM grades, and export packing are also available for bulk orders.',
    highlights: [
      '90 – 400 GSM',
      'Double-Sided Laminated',
      '100% Waterproof',
      'UV Resistant',
      'Agriculture · Transport · Storage',
      'Custom Sheet Sizes'
    ],
    sectorSummary: 'Agriculture · Transport · Storage',
    packingSummary: 'Folded Sheets, Bundles & Custom Sizes',
    materialInfo: 'Virgin High-Density Polyethylene (HDPE) woven base fabric with double-sided Low-Density Polyethylene (LDPE) coating and masterbatch UV inhibitors.',
    keyFeatures: [
      '100% waterproof and moisture impermeable multi-layer lamination',
      'High tensile and tear resistance prevents rip propagation from punctures',
      'Heavy-duty UV stabilization prevents sun cracking, peeling, and fading',
      'Heat-sealed continuous seams eliminate leak points',
      'Reinforced perimeter hems with enclosed rope and rustproof eyelets every meter',
      'Resistant to acids, alkalis, mildew, bird droppings, and industrial pollutants'
    ],
    benefits: [
      'Protects valuable grain, seeds, and fertilizer from rain damage during outdoor storage',
      'Eliminates cargo water damage on open flatbed trucks and container transports',
      'Lightweight and easily foldable for compact seasonal storage and quick redeployment'
    ],
    applications: [
      'Agricultural crop covers (grain storage, fodder stacks, sugarcane heaps)',
      'Truck and trailer transit covers, open container rain shields',
      'Construction site protection (curing concrete, scaffolding enclosures)',
      'Temporary monsoon shelters, disaster relief tents, and pond liners',
      'Industrial machinery covers and outdoor raw material protection'
    ],
    commercialUses: [
      'Agricultural mandis, grain procurement agencies, and warehousing corporations',
      'Transport and logistics fleet operators',
      'Building contractors & infrastructure developers',
      'Disaster management and relief organizations'
    ],
    technicalSpecs: [
      { label: 'Base Fabric', value: 'Woven High-Density Polyethylene (HDPE)' },
      { label: 'Coating', value: 'Double-Sided LDPE Lamination' },
      { label: 'GSM Range', value: '90 GSM to 400 GSM' },
      { label: 'Eyelet Spacing', value: 'Approx. 1 meter intervals on reinforced edges' },
      { label: 'Waterproofing', value: '100% Hydrostatic Barrier' },
      { label: 'UV Lifespan', value: 'Multi-season outdoor endurance' }
    ],
    availableColors: ['Ocean Blue / Silver', 'Olive Green / Dark Green', 'Yellow / Black', 'Silver / Black'],
    image: '/assets/images/products/hdpe-tarpaulin.jpg',
    alt: 'Heavy duty waterproof HDPE Tarpaulin with brass eyelets by OM Polymer'
  },
  {
    id: 'polyester-rope',
    name: 'Polyester Rope',
    category: 'Ropes',
    polymerType: 'Polyester',
    shortDescription: 'Low-stretch, high-tenacity polyester rope in 4 mm to 32 mm diameters built for winches, heavy mooring, and long-term outdoor rigging.',
    fullDescriptionParagraphs: [
      'OM Polymer is a Polyester Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% high-tenacity continuous filament polyester (PET), constructed in double-braided or 3-strand hawser profiles in diameters from 4 mm to 32 mm. It is known for its low stretch, superior UV endurance, and high abrasion resistance against winches, capstans, and metal hardware.',
      'Unlike floating polyolefin lines, polyester has a higher specific gravity (1.38) so it sinks in water while keeping 100% of its tensile strength wet or dry. That makes it a dependable choice for permanent ship mooring, crane winches, heavy equipment pulling, flagpole halyards, and arborist rigging. With a high melting point of around 260°C, it delivers steady control under sustained heavy tension.',
      'With 13 years of manufacturing experience, we supply buyers across maritime, heavy manufacturing, safety, and rigging industries. You can order it in classic white with navy tracer, solid black, navy blue, silver, or custom colors, packed in coils, spools, or custom packing. Custom diameters and lengths are also available for bulk and export orders.'
    ],
    fullDescription: 'OM Polymer is a Polyester Rope manufacturer and supplier based in Dhoraji, Gujarat. We make this rope from 100% high-tenacity continuous filament polyester (PET), constructed in double-braided or 3-strand hawser profiles in diameters from 4 mm to 32 mm. It is known for its low stretch, superior UV endurance, and high abrasion resistance against winches, capstans, and metal hardware. Unlike floating polyolefin lines, polyester has a higher specific gravity (1.38) so it sinks in water while keeping 100% of its tensile strength wet or dry. That makes it a dependable choice for permanent ship mooring, crane winches, heavy equipment pulling, flagpole halyards, and arborist rigging. With a high melting point of around 260°C, it delivers steady control under sustained heavy tension. With 13 years of manufacturing experience, we supply buyers across maritime, heavy manufacturing, safety, and rigging industries. You can order it in classic white with navy tracer, solid black, navy blue, silver, or custom colors, packed in coils, spools, or custom packing. Custom diameters and lengths are also available for bulk and export orders.',
    highlights: [
      '4 mm – 32 mm',
      'Double Braid & 3 Strand',
      'Low Stretch',
      'UV & Heat Resistant',
      'Marine · Industrial · Rigging',
      'Custom Bulk Orders'
    ],
    sectorSummary: 'Marine · Industrial · Rigging',
    packingSummary: 'Coils, Spools & Custom Packing',
    materialInfo: '100% high-tenacity continuous filament Polyester (PET) fibers. Sinks in water (specific gravity 1.38), high heat resistance with melting point of ~260°C.',
    keyFeatures: [
      'Extremely low elongation (stretch) under heavy sustained working loads',
      'Superior abrasion resistance against metal chocks, winches, and capstans',
      'Highest UV and weathering resistance among standard synthetic fiber lines',
      'Maintains 100% of tensile strength wet or dry',
      'High thermal resistance with melting point of 260°C',
      'Flexible, torque-free handling in double-braid and 3-strand constructions'
    ],
    benefits: [
      'Prevents dangerous snap-back energy due to controlled, low elongation',
      'Delivers the longest operational service life in permanent outdoor installations',
      'Retains round cross-section under tension, running smoothly through blocks'
    ],
    applications: [
      'Commercial ship mooring, permanent dock pendants, and yacht rigging',
      'Industrial crane winches, heavy equipment pulling, and towing lines',
      'Flagpole halyards, safety harness lanyards, and fall-arrest rigging',
      'Arboriculture tree climbing and heavy limb lowering lines'
    ],
    commercialUses: [
      'Maritime shipping, shipbuilders, and marine port services',
      'Heavy manufacturing plants and industrial crane operations',
      'Arborist and tree care companies',
      'Safety equipment manufacturers and rigging specialists'
    ],
    technicalSpecs: [
      { label: 'Composition', value: '100% High Tenacity Polyester (PET)' },
      { label: 'Structure', value: 'Double Braided / 3-Strand Hawser' },
      { label: 'Diameter Range', value: '4 mm to 32 mm' },
      { label: 'Specific Gravity', value: '1.38 (Sinks in water)' },
      { label: 'Elongation at Break', value: 'Low (~12% - 15%)' },
      { label: 'Melting Point', value: '260°C' }
    ],
    availableColors: ['Classic White with Navy Tracer', 'Solid Black', 'Navy Blue', 'Silver'],
    image: '/assets/images/products/polyester-rope.jpg',
    alt: 'High-tenacity double braided Polyester Marine Rope coil by OM Polymer'
  }
];
