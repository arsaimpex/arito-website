export interface Product {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  features: string[];
  applications: string[];
  icon: string;
  cataloguePdf?: string;
}

export const products: Product[] = [
  {
    slug: "mdf",
    name: "MDF",
    shortDescription:
      "Medium Density Fibreboard — engineered for precision, consistency, and a flawless finish across furniture, interiors, and architectural applications.",
    description:
      "Medium Density Fibreboard (MDF) is an engineered wood product made from wood fibres bonded under heat and pressure. Known for its smooth surface, uniform density, and excellent machinability, MDF is a preferred choice for furniture, cabinetry, and interior design projects. We supply MDF in a wide range of thicknesses and grades to suit every requirement.",
    features: [
      "Smooth, uniform surface ideal for painting and laminating",
      "Consistent density throughout the board",
      "Easy to cut, drill, and machine",
      "Available in multiple thicknesses (2mm to 25mm)",
      "Moisture-resistant and fire-retardant options available",
    ],
    applications: [
      "Modular furniture & kitchen cabinets",
      "Wall panelling & partitions",
      "Shelving & display units",
      "Speaker boxes & crafts",
      "False ceilings",
    ],
    icon: "M4 6h16M4 12h16M4 18h16",
  },
  {
    slug: "plywood",
    name: "Plywood",
    shortDescription:
      "Multi-layered structural plywood — built for strength, stability, and versatile performance in construction and interior work.",
    description:
      "Plywood is a versatile engineered wood panel made from thin layers of wood veneer glued together, with adjacent layers having their grain rotated for enhanced strength and dimensional stability. Our plywood range includes commercial, marine, structural, and decorative grades sourced from India's most trusted mills.",
    features: [
      "High strength-to-weight ratio",
      "Excellent dimensional stability",
      "Available in BWR, BWP, and marine grades",
      "Wide range of thicknesses (4mm to 25mm)",
      "ISI-certified options available",
    ],
    applications: [
      "Furniture manufacturing",
      "Construction shuttering",
      "Flooring & roofing",
      "Vehicle body building",
      "Packaging & crating",
    ],
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    slug: "flexi-plywood",
    name: "Flexi Plywood",
    shortDescription:
      "Bendable plywood engineered to curve — ideal for creating flowing forms, rounded furniture, and custom architectural features.",
    description:
      "Flexi Plywood is a specially engineered plywood designed to bend and curve without cracking or breaking. Made with a specific grain orientation that allows flexibility in one direction, it is the material of choice for curved furniture, cylindrical columns, arched doorways, and other creative interior applications.",
    features: [
      "Bends easily along one axis without cracking",
      "Available in both cross-grain and long-grain flex",
      "Lightweight yet strong",
      "Can be laminated with decorative surfaces",
      "Available in various thicknesses (3mm to 12mm)",
    ],
    applications: [
      "Curved furniture & reception desks",
      "Cylindrical columns & pillars",
      "Arched doorways & window frames",
      "Exhibition & retail displays",
      "Ceiling features & wall cladding",
    ],
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
  {
    slug: "hardboard",
    name: "Hardboard",
    shortDescription:
      "High-density fibreboard — a cost-effective, smooth-surfaced panel for backing, underlayment, and general utility applications.",
    description:
      "Hardboard is a high-density fibreboard manufactured by pressing wood fibres at extremely high temperatures and pressures. It produces a strong, smooth, and cost-effective panel that is widely used in furniture backing, door skins, underlayment, and packaging. We supply standard, tempered, and perforated varieties.",
    features: [
      "Extremely smooth one-side surface",
      "High density and impact resistance",
      "Cost-effective alternative to plywood",
      "Available in standard and tempered grades",
      "Perforated options for pegboard applications",
    ],
    applications: [
      "Furniture backing & drawer bottoms",
      "Door skins & flush doors",
      "Underlayment for flooring",
      "Packaging & die-cutting",
      "Pegboards & display systems",
    ],
    icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7",
  },
  {
    slug: "uv-marble-sheets",
    name: "UV Marble Sheets",
    shortDescription:
      "High-gloss UV-coated marble-finish panels — a lightweight, cost-effective alternative to natural marble for stunning wall and surface applications.",
    description:
      "UV Marble Sheets are high-gloss panels with a realistic marble finish, produced using advanced UV coating technology. These sheets replicate the luxurious look of natural marble at a fraction of the cost and weight. They are waterproof, easy to install, and require virtually no maintenance — making them ideal for wall cladding, bathroom panels, kitchen backsplashes, and commercial interiors.",
    features: [
      "Realistic natural marble finish with high-gloss UV coating",
      "100% waterproof and moisture-resistant",
      "Lightweight — easy to handle and install",
      "Scratch-resistant and UV-stable surface",
      "Available in a wide range of marble patterns and colours",
    ],
    applications: [
      "Wall cladding & feature walls",
      "Bathroom & kitchen panels",
      "Elevator & lobby interiors",
      "Reception desks & countertops",
      "Hotel & commercial interiors",
    ],
    icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
    cataloguePdf: "/arito-uv-catalogue.pdf",
  },
  {
    slug: "wpc-pvc",
    name: "WPC / PVC Boards",
    shortDescription:
      "Waterproof composite and PVC panels — termite-proof, zero-maintenance boards for moisture-prone and high-durability environments.",
    description:
      "WPC (Wood Plastic Composite) and PVC (Polyvinyl Chloride) boards are the modern alternative to traditional wood products. These boards are 100% waterproof, termite-proof, and require zero maintenance — making them ideal for kitchens, bathrooms, outdoor furniture, and commercial spaces exposed to moisture.",
    features: [
      "100% waterproof and termite-proof",
      "Zero maintenance required",
      "Will not warp, swell, or delaminate",
      "Can be cut, drilled, and screwed like wood",
      "Fire-retardant options available",
    ],
    applications: [
      "Kitchen cabinets & bathroom vanities",
      "Outdoor furniture & decking",
      "Commercial & hospitality interiors",
      "Signage & display boards",
      "Partition walls & false ceilings",
    ],
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    slug: "softboard",
    name: "Softboard",
    shortDescription:
      "Low-density insulation fibreboard — lightweight panels for pinning, sound dampening, and thermal insulation.",
    description:
      "Softboard (also known as insulation board) is a low-density fibreboard made from natural wood fibres. It offers excellent thermal and acoustic insulation properties and is commonly used as pin-up boards, bulletin boards, and for wall and ceiling insulation. It is eco-friendly, lightweight, and easy to install.",
    features: [
      "Excellent thermal and acoustic insulation",
      "Lightweight and easy to handle",
      "Self-healing pin surface",
      "Eco-friendly natural fibre composition",
      "Available in various thicknesses and sizes",
    ],
    applications: [
      "Pin-up & bulletin boards",
      "Wall & ceiling insulation",
      "Acoustic treatment in studios & offices",
      "Underlayment for flooring",
      "Craft & display boards",
    ],
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  },
  {
    slug: "fingerjoint-rubberwood",
    name: "Fingerjoint Rubberwood",
    shortDescription:
      "Sustainable plantation hardwood — finger-jointed for superior length and stability, prized for solid furniture, flooring, and structural joinery.",
    description:
      "Fingerjoint Rubberwood is a sustainable hardwood sourced from rubber tree plantations (Hevea brasiliensis) after their latex-producing life cycle is complete. Smaller pieces are precision finger-jointed together to produce longer, stable boards with minimal waste. It is a dense, workable timber with an attractive light grain, making it ideal for solid furniture, flooring, and joinery. We supply kiln-dried, treated fingerjoint rubberwood in various dimensions.",
    features: [
      "Sustainable and eco-friendly timber source",
      "Finger-jointed for superior length and dimensional stability",
      "Dense, strong, and durable",
      "Attractive light colour with fine grain",
      "Kiln-dried and chemically treated for longevity",
    ],
    applications: [
      "Solid wood furniture",
      "Flooring & staircases",
      "Door & window frames",
      "Kitchen chopping boards & utensils",
      "Toys & handicrafts",
    ],
    icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
  },
  {
    slug: "veneer",
    name: "Veneer",
    shortDescription:
      "Thin slices of natural wood — used to add beauty and character to surfaces, furniture, and architectural interiors.",
    description:
      "Veneer is a thin slice of natural wood, typically less than 3mm thick, peeled or sliced from logs. It is used to cover surfaces of furniture, doors, panels, and interiors to give them the rich appearance of solid wood at a lower cost. We supply veneers in a wide variety of wood species, grains, and finishes to suit every design requirement.",
    features: [
      "Natural wood grain with authentic look and feel",
      "Available in a wide range of species and finishes",
      "Cost-effective alternative to solid wood surfaces",
      "Can be applied to MDF, plywood, and particle board",
      "Available in various cuts — crown, quarter, and rift",
    ],
    applications: [
      "Furniture surface finishing",
      "Door skins & panelling",
      "Wall cladding & ceiling panels",
      "Architectural interiors",
      "Custom cabinetry & millwork",
    ],
    icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
  },
  {
    slug: "asa-laminates",
    name: "ASA Laminates",
    shortDescription:
      "Advanced surface acrylic laminates — high-gloss, UV-resistant panels for premium furniture and interior surfaces.",
    description:
      "ASA (Acrylonitrile Styrene Acrylate) Laminates are premium surface finishing materials known for their exceptional gloss, UV resistance, and durability. Unlike traditional laminates, ASA laminates offer superior weather resistance and colour retention, making them suitable for both interior and exterior applications. We supply ASA laminates in a wide range of colours, textures, and finishes.",
    features: [
      "High-gloss finish with excellent colour retention",
      "Superior UV and weather resistance",
      "Scratch-resistant and anti-fingerprint options",
      "Available in solid colours, wood grains, and textures",
      "Suitable for both interior and exterior use",
    ],
    applications: [
      "Modular kitchen shutters & cabinets",
      "Wardrobe & furniture surfaces",
      "Wall cladding & panelling",
      "Commercial & retail interiors",
      "Exterior facades & signage",
    ],
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z",
  },
  {
    slug: "base-ply",
    name: "Base Ply",
    shortDescription:
      "Core and face veneer plywood base — the essential raw material for veneer pasting industries and plywood manufacturing.",
    description:
      "Base Ply is a foundational plywood product used as the substrate in veneer pasting industries. It consists of core veneer and face veneer layers that serve as the raw material for manufacturing finished plywood. Base Ply is essential for manufacturers who apply decorative veneers, laminates, or other surface finishes to produce final plywood products.",
    features: [
      "Available in various core veneer compositions",
      "Smooth face veneer surface ready for pasting",
      "Consistent thickness and flatness",
      "Available in standard and custom sizes",
      "Suitable for both hardwood and softwood veneer pasting",
    ],
    applications: [
      "Veneer pasting & lamination industries",
      "Plywood manufacturing raw material",
      "Decorative plywood production",
      "Custom panel manufacturing",
      "Furniture & interior panel production",
    ],
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    slug: "lap-desks-clipboards",
    name: "Lap Desks & Clipboards",
    shortDescription:
      "Portable writing surfaces — lightweight, sturdy lap desks and clipboards crafted from quality board materials for everyday use.",
    description:
      "Our Lap Desks and Clipboards are manufactured from high-quality MDF and hardboard, designed for comfortable writing, reading, and working on the go. Available in a range of sizes and finishes, these products are popular across schools, offices, hospitals, and households. We supply in bulk to institutions, distributors, and retailers across India.",
    features: [
      "Made from premium MDF and hardboard",
      "Smooth writing surface with clean edges",
      "Lightweight yet durable construction",
      "Available in multiple sizes and finishes",
      "Bulk supply for institutional and retail orders",
    ],
    applications: [
      "Schools & educational institutions",
      "Office & corporate use",
      "Hospitals & clinics",
      "Household & study use",
      "Retail & stationery distribution",
    ],
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
  },
  {
    slug: "shipping-logistics",
    name: "Shipping & Logistics",
    shortDescription:
      "End-to-end transport and logistics solutions — reliable shipping services for businesses across India.",
    description:
      "Arito offers comprehensive shipping and logistics services built on decades of experience in moving goods across India. Our well-established transport network connects Jaipur, Kolkata, Mumbai, and beyond — offering reliable, cost-effective shipping for businesses of all sizes. Whether you need to move raw materials, finished goods, or bulk cargo, we provide end-to-end logistics support with trusted transport partners.",
    features: [
      "PAN India delivery network",
      "Bulk, part-load, and full-load shipping options",
      "Expert handling of heavy and fragile cargo",
      "Real-time order tracking and coordination",
      "Competitive freight rates with reliable timelines",
    ],
    applications: [
      "Raw material & finished goods transport",
      "Warehouse-to-warehouse transfers",
      "Project site delivery for contractors",
      "Multi-city distribution for large orders",
      "Last-mile delivery to retail & dealers",
    ],
    icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
  },
  {
    slug: "5d-sheets",
    name: "5D Sheets",
    shortDescription:
      "Textured 3D-effect wall panels — stunning visual depth and dimension for feature walls and modern interiors.",
    description:
      "5D Sheets are decorative wall panels that create a striking three-dimensional visual effect on flat surfaces. These panels combine depth, texture, and high-definition printing to produce a lifelike 5D appearance that transforms ordinary walls into stunning feature surfaces. They are lightweight, easy to install, and available in a wide range of designs — from natural stone and brick to abstract and geometric patterns.",
    features: [
      "Realistic 3D visual depth effect",
      "High-definition printed surface",
      "Lightweight and easy to install",
      "Waterproof and easy to clean",
      "Available in a wide range of designs and textures",
    ],
    applications: [
      "Feature walls & accent walls",
      "Living room & bedroom interiors",
      "Hotel & restaurant decor",
      "Retail & showroom displays",
      "Office reception & lobby areas",
    ],
    icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    slug: "melamine",
    name: "Melamine",
    shortDescription:
      "Industrial-grade melamine resin — the essential raw material for laminate manufacturing, adhesive formulation, and surface coating.",
    description:
      "Melamine is a versatile organic compound widely used as a raw material in the wood panel and laminate industry. It is a key ingredient in the production of melamine-formaldehyde resin, which is used for manufacturing high-pressure laminates, adhesives, and surface coatings. We supply high-purity melamine powder in bulk to manufacturers across India.",
    features: [
      "High-purity industrial-grade melamine powder",
      "Consistent quality for reliable formulation",
      "Bulk supply for manufacturing operations",
      "Used in resin, adhesive, and coating production",
      "Competitively priced with reliable supply chain",
    ],
    applications: [
      "High-pressure laminate manufacturing",
      "Melamine-formaldehyde resin production",
      "Adhesive formulation for plywood & MDF",
      "Surface coating & impregnation",
      "Moulding compound production",
    ],
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
