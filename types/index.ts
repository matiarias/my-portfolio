export interface ProjectTechnology {
  id: number;
  title: string;
}

export interface ProjectLink {
  url: string;
  localized?: boolean;
}

export interface ProjectLinks {
  github: ProjectLink;
  deploy: ProjectLink;
}

export interface Project {
  id: number;
  image: string | Record<PortfolioLocale, string>;
  featured?: boolean;
  mobileImage?: string;
  technologies: ProjectTechnology[];
  links: ProjectLinks;
}

export interface WorkSkill {
  id: number;
  skillJob: string;
}

export interface WorkExperience {
  id: number;
  company: string;
  skills: WorkSkill[];
}

export interface TitleSectionsProps {
  title: string;
}

export type PortfolioLocale = "en" | "es";

export interface PortfolioContent {
  metadata: {
    title: string;
    imageAlt: string;
    cardLine: string;
    description: string;
  };
  navigation: {
    skip: string;
    primaryLabel: string;
    mobileLabel: string;
    openMenu: string;
    closeMenu: string;
    changeLanguage: string;
    brandLabel: string;
    links: Array<{ href: string; label: string }>;
  };
  social: {
    linkedin: string;
    github: string;
    email: string;
  };
  role: string;
  hero: {
    location: string;
    work: string;
    description: string;
    contactCta: string;
    availability: string;
    localTimeLabel: string;
  };
  about: {
    title: string;
    description: string[];
    facts: {
      baseLabel: string;
      base: string;
      availabilityLabel: string;
      availability: string;
      focusLabel: string;
      focus: string;
    };
    agents: {
      title: string;
      workflow: string;
      context: string;
      example: string;
      link: string;
      toolsLabel: string;
      tools: string[];
      stepsLabel: string;
      steps: string[];
    };
    highlights: Array<{ title: string; description: string }>;
  };
  experience: {
    title: string;
    technologiesLabel: string;
    items: Record<
      number,
      {
        position: string;
        startDate: string;
        endDate: string;
        highlights: string[];
      }
    >;
  };
  projects: {
    title: string;
    githubLabel: string;
    deployLabel: string;
    featuredLabel: string;
    viewLabel: string;
    viewGrid: string;
    viewList: string;
    technologiesLabel: string;
    items: Record<number, { title: string; description: string }>;
  };
  contact: {
    heading: string;
    intro: string;
    write: string;
    connect: string;
    code: string;
    github: string;
    copy: string;
    copied: string;
    failed: string;
    title: string;
    email: string;
    linkedin: string;
    availability: string;
    localTimeLabel: string;
    profilesLabel: string;
  };

  music: {
    play: string;
    pause: string;
    error: string;
    nowPlaying: string;
    paused: string;
    trackTitle: string;
    trackMeta: string;
  };
}
