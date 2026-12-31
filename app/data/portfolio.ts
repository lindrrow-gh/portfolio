// Profile content that rarely changes. Projects and jobs live in Supabase,
// with the copy in ./cv-content.ts as the fallback.

export interface Project {
  number: string;
  name: string;
  company: string | null;
  type: string;
  description: string;
  highlights: string[];
  tags: string[];
  mark: string;
  url: string | null;
}

export interface Experience {
  companyId: number;
  company: string;
  companyAddress: string | null;
  positions: ExperiencePosition[];
  clients: ExperienceClient[];
}

export interface ExperiencePosition {
  id: number;
  period: string;
  role: string;
  location: string;
  detail: string;
  highlights: string[];
}

export interface ExperienceClient {
  id: number;
  displayOrder: number;
  name: string;
  address: string | null;
  positions: ExperiencePosition[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  url?: string;
}

export const profile = {
  name: "Nelson Bathan Jr.",
  role: "Senior Software Engineer",
  location: "Philippines",
  availability: "Open to remote roles",
  email: "jrnelson.bathan@gmail.com",
  linkedIn: "https://www.linkedin.com/in/nelsonjr-bathan",
  // Add a GitHub profile URL here and the link appears across the site.
  gitHub: null as string | null,
  headline: ["One codebase.", "Every screen."],
  introduction:
    "I’m a senior Flutter engineer with 5+ years shipping production apps to Android, iOS, web, macOS and Windows, and leading the teams behind them.",
  summary:
    "Senior software engineer specializing in Flutter, with 5+ years shipping production apps across Android, iOS, web, macOS and Windows. Led two mobile teams at Peddlr, including the Peddlr POS app (1M+ downloads) and its QRPH wallet, Kankolek, plus Peddlr Lite, a digital wallet built on AWS Amplify. Most recently led the Showfiles feature in a professional audio control platform at Karno Sound (London). Startup background: owning features from concept to store release, and supporting production under critical-bug SLAs. Takes the initiative to simplify processes, reduce costs and increase productivity. Strong in Clean Architecture, BLoC, automated testing and CI/CD. Uses AI tools (Claude, ChatGPT) daily to speed up development, ensuring all code is reviewed and tested.",
  statement:
    "I care about how software feels to use, and how it feels to maintain. I take apps from the first idea to deployment, and I stay for what happens after.",
  about: [
    "I started as a founding developer at a startup in the Philippines and grew into leading its mobile teams, with planning, code review and mentoring along the way.",
    "Most recently I spent a year inside a London software team while working from the Philippines, planning features and reviewing code with firmware, design and product colleagues.",
  ],
  initiative: {
    introduction:
      "I don’t wait to be asked. I look for ways to make work easier and more cost-effective for the company or client I’m with, then plan them and see them through.",
    examples: [
      {
        title: "Simplify processes",
        detail:
          "Hotfixes went out instantly instead of waiting days for approval.",
      },
      {
        title: "Reduce costs",
        detail: "Our own release pipeline replaced a paid build service.",
      },
      {
        title: "Increase productivity",
        detail:
          "Moving to Clean Architecture sped up development and cut PR conflicts.",
      },
    ],
  },
  education: {
    degree: "BS Computer Engineering",
    school: "Samar State University",
    period: "2015 – 2020",
  },
  languages: ["English", "Tagalog", "Waray-Waray (native)"],
};

export const skills: SkillGroup[] = [
  {
    title: "Languages and frameworks",
    items: [
      "Dart",
      "Flutter (mobile, web, desktop)",
      "native Android and Swift",
      "Python",
      "PHP (Laravel)",
      ".NET",
      "C#",
      "Rust",
      "Node.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Architecture and state",
    items: [
      "Clean Architecture",
      "MVVM",
      "MVC",
      "BLoC",
      "Provider",
      "GetX",
      "GoRouter",
    ],
  },
  {
    title: "APIs and data",
    items: [
      "REST",
      "GraphQL",
      "WebSocket",
      "AES70/OCA",
      "MySQL",
      "SQLite (sqflite)",
      "Hive",
    ],
  },
  {
    title: "Cloud and services",
    items: [
      "AWS (Amplify, Cognito, EC2, Lambda)",
      "Firebase (FCM, Crashlytics, Authentication, Realtime DB, Analytics)",
      "AppsFlyer",
      "CleverTap",
      "AdMob",
    ],
  },
  {
    title: "Authentication and security",
    items: [
      "JWT",
      "OAuth2",
      "AWS Cognito",
      "Firebase Authentication",
      "Supabase Authentication",
    ],
  },
  {
    title: "Device and native features",
    items: [
      "Bluetooth Low Energy",
      "deep linking",
      "barcode scanning",
      "receipt printers",
      "camera",
      "GPS",
      "push notifications",
    ],
  },
  {
    title: "Testing and delivery",
    items: [
      "Unit tests",
      "widget tests",
      "Gherkin integration tests",
      "GitHub Actions",
      "Bitbucket Pipelines",
      "Fastlane",
      "Codemagic",
      "Shorebird code push",
      "Flutter DevTools",
      "Google Play Console",
      "AI-assisted development (Claude, ChatGPT)",
      "Git",
    ],
  },
  {
    title: "Production support",
    items: ["SLA-driven bug triage", "hotfix releases", "smoke testing"],
  },
  {
    title: "Leadership",
    items: [
      "Agile/Scrum",
      "team lead",
      "code review",
      "mentoring",
      "stakeholder communication",
    ],
  },
];

/**
 * Real quotes only, used with the person's permission. The section stays
 * hidden while this list is empty. Example entry:
 *
 * {
 *   quote: "What they said, in their own words.",
 *   name: "Full name",
 *   role: "Job title, Company",
 *   url: "https://www.linkedin.com/in/their-profile",
 * }
 */
export const testimonials: Testimonial[] = [];
