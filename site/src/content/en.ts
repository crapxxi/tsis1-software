import type { Content } from './types';

const en: Content = {
  meta: {
    siteTitle: 'Alikhan Turugeldiyev',
    homeTitle: 'Home',
    educationTitle: 'Education',
    subjectsTitle: 'Subjects',
    projectsTitle: 'Projects',
    activitiesTitle: 'Activities',
    plansTitle: 'Plans',
    contactTitle: 'Contact',
    notFoundTitle: 'Page not found',
    homeDescription:
      'Alikhan Turugeldiyev — Information Systems student at KBTU and backend developer. Java, Go, C++. Almaty, Kazakhstan.',
    educationDescription:
      'Education of Alikhan Turugeldiyev: Information Systems at KBTU, expected graduation 2028.',
    subjectsDescription:
      'University subjects studied by Alikhan Turugeldiyev at KBTU, from calculus to software engineering.',
    projectsDescription:
      'Backend and AI projects by Alikhan Turugeldiyev: DIUM, learning-backend, learning-ai, kodta.me.',
    activitiesDescription:
      'Activities of Alikhan Turugeldiyev: hobbies, achievements and extracurricular work.',
    plansDescription:
      'Plans of Alikhan Turugeldiyev: computational physics and growing into a strong software engineer.',
    contactDescription:
      'Contact Alikhan Turugeldiyev through the form or via GitHub, LinkedIn and Telegram.',
  },
  nav: {
    home: 'Home',
    education: 'Education',
    subjects: 'Subjects',
    projects: 'Projects',
    activities: 'Activities',
    plans: 'Plans',
    contact: 'Contact',
  },
  header: {
    logoAlt: 'Alikhan Turugeldiyev — homepage',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skipLink: 'Skip to content',
  },
  home: {
    tagline: 'Information Systems student at KBTU · backend developer',
    location: 'Almaty, Kazakhstan',
    intro:
      'I am a third-year Information Systems student at KBTU. I build backend systems in Java, Go and C++, and I like understanding how things work from the ground up — from memory allocators to neural networks.',
    primaryCta: 'View projects',
    secondaryCta: 'Contact me',
    facts: {
      study: {
        title: 'Study',
        lines: ['KBTU', 'Information Systems', '3rd year'],
      },
      stack: {
        title: 'Stack',
        lines: ['Java, Spring Boot', 'Go, C++', 'PostgreSQL, Docker'],
      },
      interests: {
        title: 'Interests',
        lines: ['Music, literature', 'Mathematics', 'Chess'],
      },
    },
  },
  education: {
    intro:
      'My education so far, from school to university. I am currently in my third year of a Bachelor’s degree.',
    current: {
      school: 'Kazakh-British Technical University (KBTU)',
      faculty: 'School of Information Technology and Engineering',
      degree: 'Bachelor’s in Information Systems',
      detail:
        'Currently in the 3rd year. Expected graduation in 2028.',
    },
    previous: {
      school: 'Gymnasium School No. 13, Almaty',
      detail:
        'Secondary education before KBTU.',
    },
    labels: {
      now: 'Now',
      earlier: 'Earlier',
    },
  },
  subjects: {
    intro:
      'The main university subjects I have studied. The list reflects the curriculum, not grades.',
    items: [
      { name: 'Calculus', detail: 'Limits, derivatives, integrals and series — the mathematical foundation for everything that follows.' },
      { name: 'Linear Algebra', detail: 'Vectors, matrices and systems of linear equations, with attention to what happens in higher dimensions.' },
      { name: 'Discrete Mathematics', detail: 'Logic, sets, graph theory and combinatorics — the language of computer science.' },
      { name: 'Physics', detail: 'Classical mechanics and electromagnetism, the subject I want to return to in depth.' },
      { name: 'Programming Principles (Python)', detail: 'Core programming concepts and clean code through Python.' },
      { name: 'Object-Oriented Programming (Java)', detail: 'Classes, interfaces, inheritance and design patterns in Java.' },
      { name: 'Algorithms and Data Structures', detail: 'Complexity analysis, sorting, trees, graphs and the structures behind efficient programs.' },
      { name: 'Database Systems', detail: 'Relational models, SQL, normalization and transaction handling.' },
      { name: 'Web Development', detail: 'How the web works end to end: HTTP, frontend basics and server-side logic.' },
      { name: 'Software Engineering', detail: 'Version control, testing, architecture and the discipline of building software in a team.' },
    ],
  },
  projects: {
    intro:
      'Projects I have built. All links lead to public pages.',
    items: [
      {
        title: 'DIUM',
        description:
          'A food pre-ordering platform for university cafes. Students order ahead and skip the queue; cafe owners receive WhatsApp notifications about new orders. Launched as a working product at dium.kz.',
        tags: ['Java 17', 'Spring Boot', 'PostgreSQL', 'JWT', 'Angular', 'Docker'],
        links: [
          { label: 'dium.kz', href: 'https://dium.kz' },
          { label: 'Documentation on GitHub', href: 'https://github.com/crapxxi/dium-documentation' },
        ],
      },
      {
        title: 'learning-backend',
        description:
          'Backend systems built from scratch in C++: a custom pool allocator (benchmarked 37× faster than malloc for fixed-size blocks), an HTTP parser, a thread pool, a sharded in-memory key-value store and a rate limiter that sustained about 81,000 requests per second in a stress test.',
        tags: ['C++', 'Systems programming', 'Benchmarks'],
        links: [{ label: 'GitHub', href: 'https://github.com/crapxxi/learning-backend' }],
      },
      {
        title: 'learning-ai',
        description:
          'A neural-network framework written in pure C++ with no machine-learning libraries. Its MNIST classifier reaches 98.2% test accuracy.',
        tags: ['C++', 'Neural networks', 'No ML libraries'],
        links: [{ label: 'GitHub', href: 'https://github.com/crapxxi/learning-ai' }],
      },
      {
        title: 'kodta.me',
        description:
          'My personal blog and portfolio about software engineering, where I write about what I learn.',
        tags: ['Blog', 'Portfolio', 'Writing'],
        links: [{ label: 'kodta.me', href: 'https://kodta.me' }],
      },
      {
        title: 'Go practice',
        description:
          'Learning Go through small programs — one repository of exercises and experiments I add to as I go.',
        tags: ['Go', 'Practice'],
        links: [{ label: 'GitHub', href: 'https://github.com/crapxxi/go' }],
      },
    ],
  },
  activities: {
    intro:
      'What I do outside of coursework: hobbies, achievements and self-directed study.',
    groups: [
      {
        title: 'Hobbies',
        items: ['Music', 'Literature', 'Mathematics', 'Chess'],
      },
      {
        title: 'Achievements',
        items: [
          'Launched DIUM as a working product at dium.kz',
          'Built a neural network from scratch that reaches 98.2% accuracy on MNIST',
          'Practicing open-source contributions through first-contributions',
        ],
      },
      {
        title: 'Extracurricular',
        items: [
          'Writing technical articles on kodta.me',
          'Self-directed backend and AI study roadmaps published on GitHub',
        ],
      },
    ],
  },
  plans: {
    intro: 'Where I want to go next.',
    body:
      'My plan is to understand physics deeply and write programs that solve physics problems — computational physics and simulations. I want to grow into a strong software engineer and I am open to working abroad.',
  },
  contact: {
    intro:
      'Send me a message through the form below, or find me on GitHub, LinkedIn and Telegram.',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      website: 'Website',
    },
    validation: {
      nameRequired: 'Please enter your name.',
      nameLength: 'Name must be between 2 and 80 characters.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      messageRequired: 'Please enter a message.',
      messageLength: 'Message must be between 10 and 2000 characters.',
    },
    status: {
      rateLimited: 'Too many messages were sent. Please try again in an hour.',
      success: 'Your message has been sent. Thank you!',
      error: 'The message could not be sent. Please try again later.',
      networkError:
        'The message could not be sent. Check your connection and try again.',
    },
    direct: {
      title: 'Elsewhere',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      telegram: 'Telegram',
    },
    privacy:
      'This site does not use tracking cookies or analytics. Your language choice is stored only in your browser. Messages sent through the form (name, email, message) are stored on this site’s hosting only so I can reply, are never shared, and are deleted within 90 days.',
  },
  notFound: {
    heading: 'Page not found',
    body: 'The page you are looking for does not exist or has moved.',
    action: 'Go to the homepage',
  },
  footer: {
    privacyLink: 'Privacy',
    langLabel: 'Language',
  },
  langNames: { kk: 'KZ', ru: 'RU', en: 'EN' },
};

export default en;
