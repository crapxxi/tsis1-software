export type Lang = 'kk' | 'ru' | 'en';

export interface NavLink {
  to: string;
  label: string;
}

export interface Subject {
  name: string;
  detail: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
}

export interface ActivityGroup {
  title: string;
  items: string[];
}

export interface FactCard {
  title: string;
  lines: string[];
}

export interface Content {
  meta: {
    siteTitle: string;
    homeTitle: string;
    educationTitle: string;
    subjectsTitle: string;
    projectsTitle: string;
    activitiesTitle: string;
    plansTitle: string;
    contactTitle: string;
    notFoundTitle: string;
    homeDescription: string;
    educationDescription: string;
    subjectsDescription: string;
    projectsDescription: string;
    activitiesDescription: string;
    plansDescription: string;
    contactDescription: string;
  };
  nav: {
    home: string;
    education: string;
    subjects: string;
    projects: string;
    activities: string;
    plans: string;
    contact: string;
  };
  header: {
    logoAlt: string;
    menuOpen: string;
    menuClose: string;
    skipLink: string;
  };
  home: {
    tagline: string;
    location: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    facts: { study: FactCard; stack: FactCard; interests: FactCard };
  };
  education: {
    intro: string;
    current: {
      school: string;
      faculty: string;
      degree: string;
      detail: string;
    };
    previous: {
      school: string;
      detail: string;
    };
    labels: {
      now: string;
      earlier: string;
    };
  };
  subjects: {
    intro: string;
    items: Subject[];
  };
  projects: {
    intro: string;
    items: Project[];
  };
  activities: {
    intro: string;
    groups: ActivityGroup[];
  };
  plans: {
    intro: string;
    body: string;
  };
  contact: {
    intro: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      website: string;
    };
    validation: {
      nameRequired: string;
      nameLength: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
      messageLength: string;
    };
    status: {
      success: string;
      error: string;
      networkError: string;
      rateLimited: string;
    };
    direct: {
      title: string;
      github: string;
      linkedin: string;
      telegram: string;
    };
    privacy: string;
  };
  notFound: {
    heading: string;
    body: string;
    action: string;
  };
  footer: {
    privacyLink: string;
    langLabel: string;
  };
  langNames: Record<Lang, string>;
}
