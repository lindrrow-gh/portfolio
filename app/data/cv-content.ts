import type { Experience, Project } from "./portfolio";

// Projects and jobs from the CV. The site shows this copy when Supabase is
// unreachable or has not had supabase/cv-update.sql applied yet.

export const cvProjects: Project[] = [
  {
    number: "01",
    name: "Peddlr",
    company: "Peddlr Philippines Inc.",
    type: "Point of sale for small businesses",
    description:
      "A mobile point of sale with 1M+ downloads. I joined as a founding developer and later led the team. Shops use it to track sales, expenses and inventory, so it has to keep working when the signal doesn’t.",
    highlights: [
      "Cut release costs from about $12,000 to $200 a year by replacing a paid build service with our own automated pipeline",
      "Resolved 90% of reported crashes and errors using Google Play Console, DevTools and logs",
      "Led Kankolek, the in-app wallet that accepts QRPH payments from multiple wallets and banking apps",
      "Made the app work fully without internet, then sync products and transactions in bulk",
    ],
    tags: ["Flutter", "SQLite", "Hive", "WebSocket", "BLE", "Laravel"],
    mark: "p.",
    url: "https://apps.apple.com/ph/app/peddlr/id1538818845",
  },
  {
    number: "02",
    name: "Peddlr Lite",
    company: "Peddlr Philippines Inc.",
    type: "Digital wallet and digital products",
    description:
      "A digital wallet and digital products app. I architected its frontend with Clean Architecture and BLoC. Balances update in real time over GraphQL, on AWS Amplify.",
    highlights: [
      "Cut hotfix delivery from days of waiting for approval to an instant update, with Shorebird code push",
      "Led two mobile teams with 8 engineers through planning, code review and mentoring",
      "Integrated payment and digital product APIs, with guards that stop duplicate wallet submissions",
      "Set up AWS Cognito sign-in and GoRouter deep linking",
    ],
    tags: ["Flutter", "BLoC", "AWS Amplify", "Cognito", "GraphQL", "Shorebird"],
    mark: "pl.",
    url: "https://apps.apple.com/app/id6745510269",
  },
  {
    number: "03",
    name: "SEPIA Client",
    company: "Karno Sound Limited",
    type: "Professional audio control",
    description:
      "A Flutter app for web, macOS and Windows that discovers professional audio devices, routes sound between them and controls them remotely. I helped build it as part of a London software team.",
    highlights: [
      "Led Showfiles, which saves a whole system so users can reload it exactly as it was or move it to another device",
      "Replaced a fixed set of audio routes with a dynamic model that stays in sync as the system changes",
      "Helped raise test coverage with unit and Gherkin integration tests",
      "Resolved issues between the Rust host process and the Flutter client",
    ],
    tags: ["Flutter web and desktop", "AES70/OCA", "Rust", "Gherkin"],
    mark: "S",
    url: "https://apps.apple.com/us/app/sepia-control/id6480720193",
  },
];

export const cvExperiences: Experience[] = [
  {
    companyId: 1,
    company: "MicroSourcing Philippines Inc.",
    companyAddress: "Parañaque City, Metro Manila, Philippines",
    positions: [],
    clients: [
      {
        id: 3,
        displayOrder: 1,
        name: "Karno Sound Limited",
        address: "London, UK",
        positions: [
          {
            id: 1,
            period: "Sep 2025 – Aug 2026",
            role: "Software Engineer",
            location: "Remote",
            detail:
              "Embedded in Karno’s London software team, building SEPIA Client for web, macOS and Windows.",
            highlights: [
              "Led the Showfiles feature, which saves the full system state (configuration, settings, routing, module data, presets, snapshots and user changes) so users can reload a setup exactly as it was or move it between devices and sessions.",
              "Reworked OCA Matrix handling from a fixed, limited set to a dynamic model, so audio routing and control adapt and stay in sync as the system changes.",
              "Maintained the AES70/OCA integration layer and the REST integration for device configuration and management.",
              "Wrote unit and Gherkin integration tests, helping raise test coverage.",
              "Diagnosed and resolved issues between the Rust host process and the Flutter client.",
              "Maintained the GitHub Actions pipelines that build and test the desktop and web apps.",
              "Reviewed pull requests and planned features with UK-based firmware, UI/UX and product teams.",
              "Integrated AI-assisted development tools, including Claude and ChatGPT, into daily workflows to improve development efficiency while ensuring code quality through review and validation.",
            ],
          },
        ],
      },
    ],
  },
  {
    companyId: 2,
    company: "Peddlr Philippines Inc.",
    companyAddress: "Samar, Philippines",
    clients: [],
    positions: [
      {
        id: 2,
        period: "Apr 2024 – Jun 2025",
        role: "Senior Lead Software Engineer, Flutter",
        location: "Philippines",
        detail:
          "Led two mobile teams and architected the frontend of Peddlr Lite, a digital wallet app.",
        highlights: [
          "Led two mobile teams with 8 engineers, owning planning with the project manager, task delegation, code reviews and mentoring.",
          "Architected the frontend of Peddlr Lite with Clean Architecture, BLoC, GoRouter deep linking, and AWS Amplify with Cognito authentication and real-time GraphQL wallet balances and transactions.",
          "Set up Shorebird code push across Staging, UAT and Production tracks, cutting hotfix delivery from days of waiting for approval to an instant update.",
          "Integrated REST APIs for payment processing and digital products, and prevented duplicate submissions on wallet actions with state-based guards.",
        ],
      },
      {
        id: 3,
        period: "Apr 2022 – Mar 2024",
        role: "Lead Software Engineer, Flutter",
        location: "Philippines",
        detail:
          "Led a team of four, built the in-app wallet and automated store releases.",
        highlights: [
          "Replaced the Codemagic release workflow with a self-managed CI/CD pipeline using Bitbucket Pipelines with local runners, Fastlane and Python automation, reducing annual delivery costs from about $12,000 to $200.",
          "Diagnosed crashes and performance issues with Google Play Console (crashes and ANRs), DevTools and logs, resolving 90% of reported crashes and errors.",
          "Led development of Kankolek, the digital wallet in Peddlr, accepting payments including QRPH from multiple wallets and mobile banking apps.",
          "Ran the team under a service-level agreement (SLA) for critical production bugs, with a triage, hotfix and smoke-test process.",
          "Migrated the app to Clean Architecture with BLoC, speeding up development, reducing PR conflicts and making the codebase more scalable and maintainable.",
          "Led a team of four, with task delegation and code reviews for every release.",
          "Integrated AppsFlyer and CleverTap tracking.",
        ],
      },
      {
        id: 4,
        period: "Jul 2021 – Mar 2022",
        role: "Founding Developer",
        location: "Philippines",
        detail:
          "Developed Peddlr, a mobile point of sale for small businesses that went on to pass 1M downloads.",
        highlights: [
          "Developed the core of Peddlr: authentication, sales tracking, expense logging, inventory management and basic accounting reports.",
          "Owned releases to Play Store, App Store and AppGallery, including certificates, provisioning profiles and store updates.",
          "Implemented offline-first storage (SQLite, Hive, SharedPreferences) so the app works fully without internet.",
          "Integrated Bluetooth Low Energy barcode scanners and receipt printers, plus camera, GPS and Firebase push notifications.",
          "Built WebSocket sync for bulk product and transaction updates.",
          "Built Laravel APIs and maintained MySQL and AWS EC2 until infrastructure moved to the backend team.",
        ],
      },
    ],
  },
];
