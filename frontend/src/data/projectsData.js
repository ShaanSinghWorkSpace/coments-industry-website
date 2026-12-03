
const installationImages = import.meta.glob(
  "../assets/installations/*.{jpeg,jpg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const getImage = (filename) => {
  const entry = Object.entries(installationImages).find(([path]) =>
    path.toLowerCase().endsWith(`/${filename.toLowerCase()}`)
  );

  return entry?.[1] || "";
};

export const projects = [
  {
    id: "modern",
    slug: "modern",
    client: "Modern",
    title: "Modern Store Installation",
    category: "Sweet Shop",
    location: "To be confirmed",
    description:
      "A completed commercial display installation for Modern. Explore the installation photographs to see the finished setup.",
    equipment: [
      "Commercial display counters",
      "Display equipment",
    ],
    coverImage: getImage("Store4.jpeg"),
    images: [
      {
        src: getImage("Store4.jpeg"),
        alt: "Modern store installation - display counter",
      },
      {
        src: getImage("Store5.jpeg"),
        alt: "Modern store installation - interior view",
      },
    ],
    featured: true,
  },
  {
    id: "mahajan-bakers",
    slug: "mahajan-bakers",
    client: "Mahajan Bakers",
    title: "Mahajan Bakers Installation",
    category: "Bakery",
    location: "To be confirmed",
    description:
      "A bakery installation featuring commercial display counters. The photographs showcase the completed store setup.",
    equipment: [
      "Commercial display counters",
      "Bakery display equipment",
    ],
    coverImage: getImage("Store8.jpeg"),
    images: [
      {
        src: getImage("Store8.jpeg"),
        alt: "Mahajan Bakers installation - main view",
      },
      {
        src: getImage("Store10.jpeg"),
        alt: "Mahajan Bakers installation - display view",
      },
      {
        src: getImage("Store11.jpeg"),
        alt: "Mahajan Bakers installation - interior view",
      },
    ],
    featured: true,
  },
  {
    id: "sweet-shop-installation",
    slug: "sweet-shop-installation",
    client: "Sweet Shop Installation",
    title: "Sweet Shop Display Installation",
    category: "Sweet Shop",
    location: "To be confirmed",
    description:
      "A completed sweet shop installation featuring commercial display equipment.",
    equipment: [
      "Commercial display counters",
      "Refrigerated display equipment",
    ],
    coverImage: getImage("Store12.jpeg"),
    images: [
      {
        src: getImage("Store12.jpeg"),
        alt: "Sweet shop installation - main view",
      },
      {
        src: getImage("Store13.jpeg"),
        alt: "Sweet shop installation - additional view",
      },
    ],
    featured: false,
  },
  {
    id: "other-installations",
    slug: "other-installations",
    client: "Additional Projects",
    title: "Other Store Installations",
    category: "Commercial Interiors",
    location: "To be confirmed",
    description:
      "A selection of additional commercial installation photographs from Coments Industry.",
    equipment: [
      "Commercial display equipment",
    ],
    coverImage: getImage("Store1.jpeg"),
    images: [
      {
        src: getImage("Store1.jpeg"),
        alt: "Commercial installation photograph 1",
      },
      {
        src: getImage("Store2.jpeg"),
        alt: "Commercial installation photograph 2",
      },
      {
        src: getImage("Store3.jpeg"),
        alt: "Commercial installation photograph 3",
      },
      {
        src: getImage("Store6.jpeg"),
        alt: "Commercial installation photograph 4",
      },
    ],
    featured: false,
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
