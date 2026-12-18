import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 7,
    featured: true,
    image: {
      es: "/assets/projects/radio-atlas-es.webp",
      en: "/assets/projects/radio-atlas-en.webp",
    },
    technologies: ["Next.js", "TypeScript", "MapLibre GL", "TanStack Query", "Tailwind"].map(
      (title, i) => ({ id: 71 + i, title }),
    ),
    links: {
      github: { url: "https://github.com/matiarias/radio-atlas" },
      deploy: { url: "https://radio-atlas-mu.vercel.app/", localized: true },
    },
  },
  {
    id: 1,
    image: "/assets/projects/interactive-portfolio.jpg",
    mobileImage: "/assets/projects/interactive-portfolio-mobile.jpg",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "GSAP"].map((title, i) => ({
      id: 11 + i,
      title,
    })),
    links: {
      github: { url: "https://github.com/matiarias/portfolio-experimental" },
      deploy: { url: "https://mati-arias-portfolio.vercel.app/", localized: true },
    },
  },
  {
    id: 2,
    image: "/assets/projects/videoclub-app.png",
    technologies: [
      {
        id: 21,
        title: "React.js",
      },

      {
        id: 22,
        title: "JavaScript",
      },

      {
        id: 23,
        title: "Tailwind",
      },

      {
        id: 24,
        title: "Firebase",
      },
    ],
    links: {
      github: {
        url: "https://github.com/matiarias/video-club-app",
      },

      deploy: {
        url: "https://video-club-app.vercel.app/",
      },
    },
  },

  {
    id: 3,
    image: "/assets/projects/search-images-app.png",
    technologies: [
      {
        id: 31,
        title: "React.js",
      },

      {
        id: 32,
        title: "JavaScript",
      },

      {
        id: 33,
        title: "Tailwind",
      },
    ],
    links: {
      github: {
        url: "https://github.com/matiarias/search-images-app",
      },

      deploy: {
        url: "https://mil-imagenes-app.vercel.app/",
      },
    },
  },

  {
    id: 4,
    image: "/assets/projects/weather-app.png",
    technologies: [
      {
        id: 41,
        title: "React.js",
      },

      {
        id: 42,
        title: "JavaScript",
      },

      {
        id: 43,
        title: "Tailwind",
      },
    ],
    links: {
      github: {
        url: "https://github.com/matiarias/the-weather-app",
      },

      deploy: {
        url: "https://the-world-weather-app.vercel.app/",
      },
    },
  },

  {
    id: 5,
    image: "/assets/projects/books-app.png",
    technologies: [
      {
        id: 51,
        title: "React.js",
      },

      {
        id: 52,
        title: "JavaScript",
      },

      {
        id: 53,
        title: "Tailwind",
      },
    ],
    links: {
      github: {
        url: "https://github.com/matiarias/the-new-york-times-books-app",
      },

      deploy: {
        url: "https://the-new-york-times-books-app.vercel.app/",
      },
    },
  },

  {
    id: 6,
    image: "/assets/projects/poetry-quotes-app.png",
    technologies: [
      {
        id: 61,
        title: "React.js",
      },

      {
        id: 62,
        title: "JavaScript",
      },

      {
        id: 63,
        title: "Tailwind",
      },
    ],
    links: {
      github: {
        url: "https://github.com/matiarias/poetry-random-quotes-app",
      },

      deploy: {
        url: "https://poetry-random-quotes-app.vercel.app",
      },
    },
  },
];
