export type Group = "all" | "interface" | "platform" | "data";

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  group: Exclude<Group, "all">;
  summary: string;
  problem: string;
  contribution: string[];
  outcomes: string[];
  stack: string[];
  source: "private" | "public";
  liveUrl?: string;
  liveLabel?: string;
  demoUrl?: string;
  shots?: Shot[];
  interfaceNote: string;
};

const demos = {
  vfp: import.meta.env.VITE_DEMO_VFP?.trim() || "",
  wordchain: import.meta.env.VITE_DEMO_WORDCHAIN?.trim() || "",
  scott: import.meta.env.VITE_DEMO_SCOTT?.trim() || "",
};

export const projects: Project[] = [
  {
    slug: "voter-formation-project",
    title: "Voter Formation Project",
    year: "2022–2025",
    role: "Lead full stack engineer",
    group: "platform",
    summary:
      "Election infrastructure that had to hold under deadline traffic, and a registration flow people could finish.",
    problem:
      "The product was a set of voter tools used at national scale. Traffic arrived in spikes, the registration path had to work in more than one language, and the team needed a way to see where people dropped out.",
    contribution: [
      "Led the engineering team and reviewed the React, TypeScript, and Sass work with the people building it.",
      "Wireframed and built a multilingual, ADA-compliant voter registration tool.",
      "Built a custom event-tracking system so the funnel could be tested instead of guessed at.",
      "Owned uptime across GKE, Firebase, the CDN, monitoring, alerting, and GitHub Actions.",
    ],
    outcomes: [
      "99.9% uptime through peak election traffic.",
      "130% increase in click-throughs on the registration tool.",
      "The tools served millions of users.",
    ],
    stack: ["React", "TypeScript", "Sass", "Firebase", "GKE", "GitHub Actions"],
    source: "private",
    demoUrl: demos.vfp || undefined,
    interfaceNote:
      "The registration, mobile, and studio interfaces stay in private repositories. When a demo deployment exists, it appears here. This repository does not contain that source.",
  },
  {
    slug: "wordchain",
    title: "Wordchain",
    year: "2026",
    role: "Design and full stack",
    group: "interface",
    summary:
      "A daily word-chain game for the UW community. Three people start. Each player adds a word and passes it on.",
    problem:
      "The game needed a phone-friendly play screen, accounts, a daily start and stop, and a result people could understand the next morning.",
    contribution: [
      "Designed and built the play flow, accounts, and the daily cycle.",
      "The interface is a React app. The record of each chain lives in Postgres.",
      "Texts and email carry the game from one player to the next.",
    ],
    outcomes: [
      "The game is live at uwwordchain.app.",
      "Players can start a chain, add a word, and pass it on without an install.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Postgres"],
    source: "private",
    liveUrl: "https://uwwordchain.app",
    liveLabel: "Open the live game",
    demoUrl: demos.wordchain || undefined,
    interfaceNote:
      "The live game is public. The source repository is private and is not part of this site. A separate demo URL can be embedded below when one is deployed.",
  },
  {
    slug: "skin-perry",
    title: "Skin Perry",
    year: "2026",
    role: "Design and frontend",
    group: "interface",
    summary:
      "A two-page campaign site for a congressional race, designed as a product page instead of a template.",
    problem:
      "The page had to feel like a consumer product, move fast, and deploy without an application server.",
    contribution: [
      "Designed the landing page as a routine and a receipt: two routes, one visual system.",
      "Built it as static HTML and CSS so Cloudflare Pages could publish it with no build step.",
      "Kept the public page light and the image review off the indexed site.",
    ],
    outcomes: [
      "A two-page site with its own type, color, and navigation.",
      "Ready to publish from a private repository on Cloudflare Pages.",
    ],
    stack: ["HTML", "CSS", "Cloudflare Pages"],
    source: "private",
    demoUrl: demos.scott || undefined,
    interfaceNote:
      "The page source stays in a private repository. Add its deployed URL and the interface embeds here.",
  },
  {
    slug: "authentic",
    title: "Campaign sites",
    year: "2020–2022",
    role: "Director of technology",
    group: "interface",
    summary:
      "Thirty-plus campaign websites, and the platform that made the next one take weeks instead of months.",
    problem:
      "Each race needed a multilingual, accessible site tied to fundraising and organizing tools. Starting from scratch every time was too slow.",
    contribution: [
      "Led a remote development team and owned budget, hiring, and delivery.",
      "Reviewed wireframes with the design team and approved the interface before build.",
      "Standardized the sites on a shared CMS, with ActBlue, NGP VAN, and Action Network.",
      "Set the engineering standards and the code review process.",
    ],
    outcomes: [
      "Delivery dropped from one or two months to about two weeks.",
      "The same platform carried national and state races, including Adam Schiff, Ilhan Omar, and Hakeem Jeffries.",
    ],
    stack: ["WordPress", "Drupal", "ActBlue", "NGP VAN", "Action Network"],
    source: "public",
    shots: [
      {
        src: "/work/schiff-home.jpg",
        alt: "Adam Schiff for Senate homepage. A signup form sits beside a portrait, with donation and volunteer paths in the header.",
        caption: "Adam Schiff for Senate",
        href: "https://www.adamschiff.com/",
      },
      {
        src: "/work/ilhan-home.jpg",
        alt: "Ilhan Omar campaign homepage. A large headline sits beside a photograph, with a signup form and a donation bar.",
        caption: "Ilhan Omar for Congress",
        href: "https://ilhanomar.com/",
      },
      {
        src: "/work/jeffries-home.jpg",
        alt: "Hakeem Jeffries campaign homepage. A blue nameplate, a signup panel, a news list, and a donation bar.",
        caption: "Hakeem Jeffries for the People",
        href: "https://hakeemjeffries.com/",
      },
    ],
    interfaceNote:
      "These sites are public. The screenshots are from the versions shipped with the team.",
  },
  {
    slug: "community-tech-alliance",
    title: "Community Tech Alliance",
    year: "2025–present",
    role: "Senior full stack engineer",
    group: "data",
    summary:
      "Data tools for partner organizations, client applications, and an agent that can answer from a semantic layer.",
    problem:
      "Partners needed structured data they could trust, and client-specific applications with access control. The warehouse and the product had to stay in step.",
    contribution: [
      "Designed interface wireframes and built client applications on React and Django REST, with schema validation and role-scoped access.",
      "Moved data from TargetSmart and Action Network into the warehouse with Airflow.",
      "Built an AI data agent on Google's Agent Development Kit and the Model Context Protocol, over a Cube semantic layer, and wrote the architecture and deployment plan.",
    ],
    outcomes: [
      "Partner reporting pipelines receive structured data from the warehouse.",
      "Client applications ship with validation and access control in the API.",
    ],
    stack: ["React", "Django REST", "Python", "Airflow", "BigQuery", "Cube"],
    source: "private",
    interfaceNote:
      "This work is described here only. No interface and no images from the client applications are shown.",
  },
  {
    slug: "onpoint",
    title: "OnPoint",
    year: "2017–2020",
    role: "Lead frontend engineer, PixelSpoke",
    group: "interface",
    summary:
      "Calculators, pricing tools, and Vue visualizations for credit union members, built to a deadline and a budget.",
    problem:
      "Members needed tools that explained a loan or a rate without a trip to a branch, and the pages had to load and pass an accessibility review.",
    contribution: [
      "Led frontend development of interactive tools and Vue data visualizations.",
      "Ran A/B tests on landing pages and measured them with Google Tag Manager.",
      "Set accessibility standards, moved hosting toward Cloudflare, and cut load times.",
    ],
    outcomes: [
      "Projects in the $150k range, delivered on time and on budget.",
      "Load times cut by about half.",
    ],
    stack: ["Vue", "JavaScript", "Google Tag Manager", "Cloudflare"],
    source: "public",
    liveUrl: "https://www.onpointcu.com/",
    liveLabel: "Visit OnPoint",
    interfaceNote:
      "The credit union site has continued since this work. The link is the live institution, not a frozen screenshot of the tools.",
  },
];

export const filters: { id: Group; label: string }[] = [
  { id: "all", label: "All" },
  { id: "interface", label: "Interfaces" },
  { id: "platform", label: "Platforms" },
  { id: "data", label: "Data" },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function neighbors(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
