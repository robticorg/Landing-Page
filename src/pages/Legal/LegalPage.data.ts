import type { LegalPageContent } from "./LegalPage.types";

const sharedDates = {
  lastUpdated: "June 11, 2026",
  effective: "June 11, 2026",
};

export const legalPages: Record<"privacy" | "terms", LegalPageContent> = {
  privacy: {
    ...sharedDates,
    eyebrow: "Legal / Privacy Policy",
    title: "Privacy Policy",
    draftLabel: "",
    draftText: "",
    sections: [
      {
        id: "overview",
        number: "01",
        title: "Overview",
        paragraphs: [
          "This Privacy Policy explains how Robtic collects, uses, stores, and protects information when you use Robtic services.",
          "This policy applies to the Robtic website, Discord community, Robtic Public Ticket Bot, RTC (Robtic Toolchain), authentication services, registry services, project templates, and related applications.",
          "Robtic follows a local-first philosophy whenever possible. Project files, environments, and runtime data remain on your device unless you explicitly choose to share them.",
        ],
      },
      {
        id: "collect",
        number: "02",
        title: "Information we collect",
        paragraphs: [
          "Depending on how you interact with Robtic, we may collect the following information:",
        ],
        bullets: [
          "Discord user IDs, usernames, avatars, and related account information;",
          "Email addresses when provided during registration or communication;",
          "Support ticket content submitted through Robtic support systems;",
          "Technical diagnostics, crash reports, and service logs required for reliability and security;",
          "Communications and feedback you send to Robtic.",
        ],
      },
      {
        id: "use",
        number: "03",
        title: "How we use information",
        paragraphs: [
          "We use collected information to provide and maintain services, authenticate users, improve reliability, respond to support requests, protect against abuse, and communicate important updates.",
          "Robtic does not sell personal information.",
        ],
      },
      {
        id: "discord",
        number: "04",
        title: "Discord data",
        paragraphs: [
          "When you use Discord-based features such as the Robtic Public Ticket Bot, we process information made available through Discord APIs, including account identifiers, server context, permissions, and ticket content.",
          "Your use of Discord remains subject to Discord's own Terms of Service and Privacy Policy.",
        ],
      },
      {
        id: "local",
        number: "05",
        title: "Local-first data handling",
        paragraphs: [
          "Core developer workflows in RTC and future Robtic tooling are designed to operate locally on your machine.",
          "Workspace files, project files, terminal output, environment variables, and runtime configurations remain under your control unless you explicitly choose to share them.",
        ],
      },
      {
        id: "cookies",
        number: "06",
        title: "Cookies & analytics",
        paragraphs: [
          "The Robtic website may use essential cookies required for functionality and security.",
          "Analytics may be used to understand aggregate website usage and improve services. Analytics data is collected in a privacy-conscious manner whenever possible.",
        ],
      },
      {
        id: "sharing",
        number: "07",
        title: "Sharing & disclosure",
        paragraphs: [
          "We may share information with service providers that help operate Robtic services under appropriate confidentiality obligations.",
          "Information may also be disclosed when required by law or when necessary to protect the rights, safety, and security of Robtic, its users, or the public.",
          "We do not sell personal data.",
        ],
      },
      {
        id: "retention",
        number: "08",
        title: "Data retention",
        paragraphs: [
          "We retain information only for as long as necessary to provide services, maintain security, comply with legal obligations, and resolve disputes.",
          "Support content and service logs may be retained for operational and security purposes.",
        ],
      },
      {
        id: "rights",
        number: "09",
        title: "Your rights",
        paragraphs: [
          "Depending on your location, you may have rights to access, correct, export, or delete your personal information and to object to or restrict certain processing activities.",
          "Requests may be submitted using the contact information below.",
        ],
      },
      {
        id: "children",
        number: "10",
        title: "Children's privacy",
        paragraphs: [
          "Robtic services are not intended for children under the minimum age required by applicable law.",
          "If you believe a child has provided personal information, please contact us so appropriate action can be taken.",
        ],
      },
      {
        id: "changes",
        number: "11",
        title: "Changes",
        paragraphs: [
          "We may update this Privacy Policy from time to time.",
          "When updates occur, the Last Updated date will be revised and material changes may be announced through Robtic services or community channels.",
        ],
      },
      {
        id: "contact",
        number: "12",
        title: "Contact",
        paragraphs: [
          "Questions regarding this Privacy Policy may be sent to privacy@robtic.org.",
        ],
      },
    ],
  },

  terms: {
    ...sharedDates,
    eyebrow: "Legal / Terms of Service",
    title: "Terms of Service",
    draftLabel: "",
    draftText: "",
    sections: [
      {
        id: "acceptance",
        number: "01",
        title: "Acceptance of terms",
        paragraphs: [
          "By accessing or using Robtic services, you agree to be bound by these Terms of Service.",
          "These Terms apply to the Robtic website, Discord community, Robtic Public Ticket Bot, RTC (Robtic Toolchain), authentication services, registry services, templates, and related applications.",
        ],
      },
      {
        id: "service",
        number: "02",
        title: "The service",
        paragraphs: [
          "Robtic provides developer tooling, templates, authentication services, registry services, community resources, and local-first development tools.",
          "Services may be modified, improved, suspended, discontinued, or expanded at any time.",
        ],
      },
      {
        id: "accounts",
        number: "03",
        title: "Eligibility & accounts",
        paragraphs: [
          "You must be at least 13 years old to use Robtic services.",
          "Certain features may require an account through Discord or another supported authentication provider.",
          "You are responsible for maintaining the security of your account and credentials.",
        ],
      },
      {
        id: "use",
        number: "04",
        title: "Acceptable use",
        paragraphs: ["You agree not to:"],
        bullets: [
          "Use the Service for unlawful activities;",
          "Attempt unauthorized access to systems, services, or accounts;",
          "Interfere with the operation or security of Robtic services;",
          "Distribute malware, malicious code, or harmful content;",
          "Violate the rights of other users or third parties.",
        ],
      },
      {
        id: "developer-responsibility",
        number: "05",
        title: "Developer responsibility",
        paragraphs: [
          "Robtic tools may generate code, create project files, install dependencies, execute commands, or interact with local development environments.",
          "You remain responsible for reviewing generated content, validating commands before execution, maintaining backups, and verifying software behavior before production use.",
        ],
      },
      {
        id: "third-party",
        number: "06",
        title: "Third-party services",
        paragraphs: [
          "Robtic may integrate with third-party services including Discord, GitHub, Docker, and other external platforms.",
          "Your use of those services remains subject to their own terms, policies, and practices.",
        ],
      },
      {
        id: "prerelease",
        number: "07",
        title: "Pre-release software",
        paragraphs: [
          "Many Robtic services are currently in active development and may be released as alpha, beta, experimental, or pre-release software.",
          "Features may change without notice and may contain bugs, limitations, or incomplete functionality.",
        ],
      },
      {
        id: "ip",
        number: "08",
        title: "Intellectual property",
        paragraphs: [
          "Robtic branding, logos, software, documentation, and original content are owned by Robtic unless otherwise stated.",
          "These Terms do not grant ownership rights to Robtic intellectual property.",
        ],
      },
      {
        id: "disclaimer",
        number: "09",
        title: "Disclaimers",
        paragraphs: [
          "The Service is provided on an 'as is' and 'as available' basis.",
          "Robtic makes no warranties regarding availability, reliability, fitness for a particular purpose, or uninterrupted operation.",
        ],
      },
      {
        id: "liability",
        number: "10",
        title: "Limitation of liability",
        paragraphs: [
          "To the maximum extent permitted by law, Robtic and its contributors shall not be liable for indirect, incidental, consequential, special, or punitive damages.",
          "This includes loss of data, loss of profits, business interruption, project corruption, or other damages arising from use of the Service.",
        ],
      },
      {
        id: "changes",
        number: "11",
        title: "Changes",
        paragraphs: [
          "We may update these Terms of Service from time to time.",
          "Continued use of the Service after changes become effective constitutes acceptance of the updated Terms.",
        ],
      },
      {
        id: "contact",
        number: "12",
        title: "Contact",
        paragraphs: [
          "Questions regarding these Terms of Service may be sent to legal@robtic.org.",
        ],
      },
    ],
  },
};