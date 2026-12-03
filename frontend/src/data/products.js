
import store4 from "../assets/installations/Store4.jpeg";
import store5 from "../assets/installations/Store5.jpeg";
import store8 from "../assets/installations/Store8.jpeg";
import store10 from "../assets/installations/Store10.jpeg";
import store11 from "../assets/installations/Store11.jpeg";
import store12 from "../assets/installations/Store12.jpeg";
import store13 from "../assets/installations/Store13.jpeg";

export const productCategories = [
  "All Products",
  "Display & Refrigeration",
  "Commercial Kitchen",
  "Cooling Solutions",
];

export const products = [
  {
    id: "glass-display-cabinet",
    slug: "glass-display-cabinet",
    name: "Glass Display Cabinet",
    category: "Display & Refrigeration",
    image: store12,
    gallery: [store12, store13, store8],
    shortDescription:
      "Glass display solutions for showcasing products in commercial food environments.",
    description:
      "A commercial display solution designed for bakeries, sweet shops and food businesses. Contact Coments Industry to discuss the suitable display configuration for your space.",
    features: [
      "Commercial display application",
      "Glass showcase design",
      "Suitable for food retail environments",
      "Configuration based on requirement",
    ],
    specifications: [
      {
        label: "Dimensions",
        value: "To be confirmed",
      },
      {
        label: "Cooling type",
        value: "To be confirmed",
      },
      {
        label: "Construction",
        value: "To be confirmed",
      },
      {
        label: "Available sizes",
        value: "To be confirmed",
      },
    ],
    configurations: [
      "Custom configuration — confirm with company",
    ],
  },

  {
    id: "bakery-display-counter",
    slug: "bakery-display-counter",
    name: "Bakery Display Counter",
    category: "Display & Refrigeration",
    image: store8,
    gallery: [store8, store10, store11],
    shortDescription:
      "Display counters for bakeries and commercial pastry environments.",
    description:
      "Bakery display counters help present baked products in an organized commercial setting. Contact the company for available sizes and configurations.",
    features: [
      "Bakery display application",
      "Commercial presentation",
      "Multiple configuration options to confirm",
      "Suitable for bakery environments",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Cooling type", value: "To be confirmed" },
      { label: "Construction", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "cake-display-tower",
    slug: "cake-display-tower",
    name: "Cake Display Tower",
    category: "Display & Refrigeration",
    image: store13,
    gallery: [store13, store12, store8],
    shortDescription:
      "Vertical display solutions for cakes and bakery products.",
    description:
      "Cake display towers provide a vertical presentation format for commercial bakery and dessert environments.",
    features: [
      "Vertical product presentation",
      "Commercial bakery application",
      "Display-focused design",
      "Configuration to be confirmed",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Cooling type", value: "To be confirmed" },
      { label: "Construction", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "chest-freezer",
    slug: "chest-freezer",
    name: "Chest Freezer",
    category: "Display & Refrigeration",
    image: store5,
    gallery: [store5, store4, store10],
    shortDescription:
      "Commercial freezing equipment for food storage requirements.",
    description:
      "Commercial chest freezer solutions for businesses that require frozen storage. Confirm capacity, dimensions and technical specifications with Coments Industry.",
    features: [
      "Commercial frozen storage",
      "Food business application",
      "Capacity options to be confirmed",
      "Technical details available on enquiry",
    ],
    specifications: [
      { label: "Capacity", value: "To be confirmed" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Cooling system", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "stainless-steel-work-table",
    slug: "stainless-steel-work-table",
    name: "Stainless Steel Work Table",
    category: "Commercial Kitchen",
    image: store4,
    gallery: [store4, store5, store11],
    shortDescription:
      "Work surfaces for food preparation and commercial kitchen operations.",
    description:
      "Commercial work tables provide a practical work surface for professional food preparation environments.",
    features: [
      "Commercial food preparation use",
      "Work surface application",
      "Size options to be confirmed",
      "Configuration based on requirement",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Material grade", value: "To be confirmed" },
      { label: "Table configuration", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "stainless-steel-sink-table",
    slug: "stainless-steel-sink-table",
    name: "Stainless Steel Sink Table",
    category: "Commercial Kitchen",
    image: store5,
    gallery: [store5, store4, store11],
    shortDescription:
      "Commercial sink table solutions for kitchen washing and cleaning areas.",
    description:
      "Sink tables are designed for commercial kitchen washing and cleaning workflows. Confirm sink layout and dimensions with the company.",
    features: [
      "Commercial washing application",
      "Sink and work area combination",
      "Layout options to be confirmed",
      "Suitable for professional kitchens",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Sink configuration", value: "To be confirmed" },
      { label: "Material grade", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "commercial-deep-fryer",
    slug: "commercial-deep-fryer",
    name: "Commercial Deep Fryer",
    category: "Commercial Kitchen",
    image: store10,
    gallery: [store10, store11, store4],
    shortDescription:
      "Frying equipment for commercial food preparation environments.",
    description:
      "Commercial deep fryer equipment for food businesses. Contact Coments Industry to confirm available models, capacity and operating specifications.",
    features: [
      "Commercial frying application",
      "Food preparation equipment",
      "Model options to be confirmed",
      "Technical specifications on enquiry",
    ],
    specifications: [
      { label: "Capacity", value: "To be confirmed" },
      { label: "Power requirements", value: "To be confirmed" },
      { label: "Dimensions", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "chaat-counter",
    slug: "chaat-counter",
    name: "Chaat Counter",
    category: "Commercial Kitchen",
    image: store8,
    gallery: [store8, store12, store13],
    shortDescription:
      "Commercial serving counters for chaat and street-food businesses.",
    description:
      "Chaat counters support commercial food preparation and serving requirements for restaurants and food retail businesses.",
    features: [
      "Chaat and food serving application",
      "Commercial counter format",
      "Layout options to be confirmed",
      "Suitable for food service businesses",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Counter layout", value: "To be confirmed" },
      { label: "Construction", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "jalebi-counter",
    slug: "jalebi-counter",
    name: "Jalebi Counter",
    category: "Commercial Kitchen",
    image: store11,
    gallery: [store11, store8, store12],
    shortDescription:
      "Serving and preparation counter solutions for jalebi businesses.",
    description:
      "Commercial jalebi counter solutions for sweet shops and food service environments. Confirm available layouts and equipment details with the company.",
    features: [
      "Jalebi preparation and serving application",
      "Commercial sweet shop use",
      "Counter configuration to be confirmed",
      "Enquiry-based specifications",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Heating equipment", value: "To be confirmed" },
      { label: "Counter layout", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "dosa-maker",
    slug: "dosa-maker",
    name: "Commercial Dosa Maker",
    category: "Commercial Kitchen",
    image: store4,
    gallery: [store4, store5, store10],
    shortDescription:
      "Commercial dosa preparation equipment for food service businesses.",
    description:
      "Dosa preparation equipment for commercial kitchens and food service operations. Confirm model and technical details with Coments Industry.",
    features: [
      "Commercial dosa preparation",
      "Food service application",
      "Model options to be confirmed",
      "Technical details on enquiry",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Heating type", value: "To be confirmed" },
      { label: "Power requirements", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "commercial-bbq-grill",
    slug: "commercial-bbq-grill",
    name: "Commercial BBQ Grill",
    category: "Commercial Kitchen",
    image: store5,
    gallery: [store5, store4, store10],
    shortDescription:
      "Grilling equipment for commercial kitchens and food businesses.",
    description:
      "Commercial BBQ grill equipment for food preparation environments. Contact the company to confirm available grill types and specifications.",
    features: [
      "Commercial grilling application",
      "Food preparation equipment",
      "Grill configuration to be confirmed",
      "Specifications available on enquiry",
    ],
    specifications: [
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Fuel type", value: "To be confirmed" },
      { label: "Cooking area", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "commercial-water-cooler",
    slug: "commercial-water-cooler",
    name: "Commercial Water Cooler",
    category: "Cooling Solutions",
    image: store10,
    gallery: [store10, store11, store5],
    shortDescription:
      "Water cooling equipment for commercial and institutional spaces.",
    description:
      "Commercial water cooler solutions for workplaces and commercial environments. Confirm capacity, cooling type and available configurations with the company.",
    features: [
      "Commercial water cooling",
      "Workplace and business application",
      "Capacity options to be confirmed",
      "Technical details on enquiry",
    ],
    specifications: [
      { label: "Capacity", value: "To be confirmed" },
      { label: "Cooling type", value: "To be confirmed" },
      { label: "Dimensions", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },

  {
    id: "chilled-water-unit",
    slug: "chilled-water-unit",
    name: "Chilled Water Unit",
    category: "Cooling Solutions",
    image: store13,
    gallery: [store13, store12, store8],
    shortDescription:
      "Commercial chilled water equipment for cooling requirements.",
    description:
      "Chilled water equipment for commercial applications. Contact Coments Industry to discuss operating requirements and available specifications.",
    features: [
      "Commercial chilled water application",
      "Cooling equipment",
      "Configuration to be confirmed",
      "Technical details available on enquiry",
    ],
    specifications: [
      { label: "Cooling capacity", value: "To be confirmed" },
      { label: "Dimensions", value: "To be confirmed" },
      { label: "Operating requirements", value: "To be confirmed" },
    ],
    configurations: ["To be confirmed"],
  },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product, limit = 3) {
  return products
    .filter(
      (item) =>
        item.category === product.category &&
        item.slug !== product.slug
    )
    .slice(0, limit);
}
