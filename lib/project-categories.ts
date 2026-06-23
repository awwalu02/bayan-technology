export type ProjectCategory = {
  slug: string;
  title: string;
  description: string;
  images: { src: string; caption: string }[];
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  {
    slug: "solar",
    title: "Solar Projects",
    description:
      "From rooftop installations to large-scale solar farms, here's a look at the solar systems we've designed and installed across Nigeria.",
    images: [
      {
        src: "/rooftop.jpg",
        caption: "Rooftop Solar Installation",
      },
      {
        src: "/work3.jpeg",
        caption: "Advanced Solar Inverter and Battery",
      },
      {
        src: "/work4.jpeg",
        caption: "Industrial Solar Energy Storage System",
      },
      {
        src: "/work5.jpeg",
        caption: "Smart Solar Surveillance System",
      },
    ],
  },
  {
    slug: "power",
    title: "Power Projects",
    description:
      "Reliable power generation, distribution, and backup systems engineered to keep businesses and institutions running without interruption.",
    images: [
      {
        src: "/work8.jpeg",
        caption: "Substation Power Upgrade",
      },
    ],
  },
  {
    slug: "security",
    title: "Security Projects",
    description:
      "Integrated CCTV, access control, and surveillance systems built around how your facility actually operates.",
    images: [
      {
        src: "/images/projects/mall-security.jpg",
        caption: "Mall Security System Integration — Kano",
      },
    ],
  },
  {
    slug: "elevator",
    title: "Elevator & Escalator Projects",
    description:
      "Installation, maintenance, and modernization of vertical transport systems across commercial and residential buildings.",
    images: [
      {
        src: "/images/projects/elevator-modernization.jpg",
        caption: "Elevator Modernization — Port Harcourt",
      },
    ],
  },
  {
    slug: "it",
    title: "IT Projects",
    description:
      "Network infrastructure, system integration, and IT support that keeps offices and sites connected and secure.",
    images: [
      {
        src: "/images/projects/it-infrastructure.jpg",
        caption: "IT Infrastructure Overhaul — Wuse, Abuja",
      },
    ],
  },
];