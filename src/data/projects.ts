// All portfolio copy lives here so it can be edited in one place.

export type ProjectSlug =
  | "voter-formation-project"
  | "wordchain"
  | "campaign-websites"
  | "senate-map"
  | "scott-perry-skincare";

export interface Fact {
  label: string;
  value: string;
  href?: string;
}

export interface SiteBuild {
  id: string;
  name: string;
  context: string;
  href: string;
  hrefLabel: string;
  image: string;
  imageAlt: string;
  points: string[];
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  /** One line under the title: who it was for and when. */
  meta: string;
  /** Short text for the card on the home page. */
  summary: string;
  /** Background tint and strong color, taken from the project's own brand. */
  color: { tint: string; ink: string };
  /** Short label shown on the card, e.g. "Live demo". */
  tags: string[];
  card: { image?: string; imageAlt: string; position?: string };
  intro: string[];
  facts: Fact[];
  pointsHeading: string;
  points: string[];
  demo?: { heading: string; note: string };
  sites?: SiteBuild[];
}

export const PROJECTS: Project[] = [
  {
    slug: "voter-formation-project",
    title: "Voter Formation Project",
    meta: "Lead full-stack engineer · 2022–2025",
    summary:
      "Voter registration and polling place tools used by millions of voters. I led the engineering team and kept everything running through election traffic.",
    color: { tint: "#efe4f2", ink: "#6d2378" },
    tags: ["Team lead", "Infrastructure", "Live demo"],
    card: {
      image: "/grabs/vfp-finder.png",
      imageAlt: "Polling place finder showing a map with voting locations and a list of nearby sites",
      position: "left top",
    },
    intro: [
      "Voter Formation Project runs digital campaigns that help people register and vote. Their tools see most of their traffic in a few days before each deadline, and on election day there's no second chance if something breaks.",
      "I led the engineering team from 2022 to 2025. I was responsible for the infrastructure as well as the apps, so I wrote features, reviewed code, and handled incidents.",
    ],
    facts: [
      { label: "Role", value: "Lead full-stack engineer" },
      { label: "When", value: "2022–2025" },
      {
        label: "Stack",
        value: "React, TypeScript, Node, Python, Firebase, Kubernetes (GKE), Google Civic Information API",
      },
    ],
    pointsHeading: "What I did",
    points: [
      "Kept the platform at 99.9% uptime through peak election traffic. I owned infrastructure, monitoring, alerting and incident response across GKE, Firebase, our CDN and GitHub Actions.",
      "Wireframed and rebuilt the multilingual voter registration tool to meet ADA standards. Click-throughs went up 130%.",
      "Built an event-tracking and analytics system from scratch so the team could run experiments at each step of the registration flow.",
      "Mentored engineers on React, TypeScript and Sass through code review and regular one-on-ones.",
    ],
    demo: {
      heading: "Try the polling place finder",
      note: "This is a rebuild of the Where to Vote card from production. Real polling data only exists while an election is open, so it uses sample addresses in Portland, Wantagh (NY) and Atlanta. Filter by type, click a pin or a row, or get directions.",
    },
  },
  {
    slug: "wordchain",
    title: "UW WordChain",
    meta: "Contract project · 2026",
    summary:
      "A daily word game for the University of Wisconsin community, played by passing it along over text. I wrote the requirements, drew the wireframes and built the whole app.",
    color: { tint: "#ecebe6", ink: "#111111" },
    tags: ["Wireframes", "Full-stack", "Live demo"],
    card: {
      image: "/grabs/wordchain-play.png",
      imageAlt: "WordChain turn screen asking the player for a word that starts with R",
      position: "top",
    },
    intro: [
      "Every morning there's a new word. Players add a word that starts with the last letter of the one before, then text the chain to a friend. The longest chain at the end of the day wins.",
      "Almost everyone arrives by tapping a link in a text message, on their phone, often mid-conversation. So most of my design work went into the first few seconds after that tap. There's no password and no email link to go find: players sign in once with a 4-digit PIN and stay signed in.",
    ],
    facts: [
      { label: "Role", value: "Requirements, wireframes and full-stack build" },
      { label: "Visual design", value: "The client's designer" },
      { label: "Stack", value: "Next.js, TypeScript, Supabase, Twilio, Resend, Vercel" },
      { label: "Live site", value: "uwwordchain.app", href: "https://uwwordchain.app" },
    ],
    pointsHeading: "What I did",
    points: [
      "Ran discovery with the client, wrote up the requirements and drew the mobile wireframes in Figma.",
      "Built the app in Next.js and TypeScript, with Supabase for the database and sign-in.",
      "Set up texting through Twilio, including carrier (A2P 10DLC) registration, and email through Resend.",
      "Built the admin panel, word checking, single-use invite links, saved contacts and the images players share.",
    ],
    demo: {
      heading: "Walk through a turn",
      note: "The phone plays through a turn on its own. Pick a step to jump to it, or pause and type your own word.",
    },
  },
  {
    slug: "campaign-websites",
    title: "Campaign and credit union websites",
    meta: "Authentic and PixelSpoke · 2017–2022",
    summary:
      "Sites for Ilhan Omar, Adam Schiff and OnPoint Community Credit Union. Partner teams designed them. I led the engineering and made sure they were accessible.",
    color: { tint: "#e3e9f8", ink: "#1d3a8f" },
    tags: ["Accessibility", "Team lead"],
    card: {
      image: "/work/schiff-desktop.jpg",
      imageAlt: "Adam Schiff for Senate homepage",
      position: "left top",
    },
    intro: [
      "I spent five years at agencies building sites like these. The visual design came from the client or a partner studio. My job was to build it so it worked for everyone, held up under heavy traffic, and could launch on a campaign's timeline.",
      "At Authentic I ran a remote, international team that shipped more than 30 sites for Senate, House and statewide races. We built a shared platform that cut a typical launch from one or two months to about two weeks.",
    ],
    facts: [
      { label: "Role", value: "Director of technology (Authentic), lead frontend engineer (PixelSpoke)" },
      { label: "Design", value: "Client and partner design teams" },
      { label: "Standard", value: "WCAG 2.1 AA" },
      { label: "Integrations", value: "ActBlue, NGP VAN, Action Network" },
    ],
    pointsHeading: "How I build for accessibility",
    points: [
      "Every page has a skip link, proper landmarks and a heading order that makes sense, so screen reader users can move around quickly.",
      "Menus, modals, donate bars and language switchers all work from the keyboard, with a visible focus ring.",
      "Form fields have real labels, and errors are announced, including on ActBlue, Action Network and banking handoffs.",
      "Text keeps enough contrast over photos, motion respects reduced-motion settings, and translated pages set the right language for screen readers.",
    ],
    sites: [
      {
        id: "ilhan-omar",
        name: "Ilhan Omar for Congress",
        context: "Authentic",
        href: "https://www.ilhanomar.com/",
        hrefLabel: "ilhanomar.com",
        image: "/work/ilhan-desktop.jpg",
        imageAlt: "Ilhan Omar for Congress homepage with an email signup form",
        points: [
          "Signup and donation flows built on Action Network and ActBlue Express that work by keyboard and screen reader.",
          "Hero text stays readable over full-bleed photos, up to 200% zoom.",
          "CMS templates keep headings and alt text in place when staff publish quickly.",
        ],
      },
      {
        id: "adam-schiff",
        name: "Adam Schiff for Senate",
        context: "Authentic",
        href: "https://www.adamschiff.com/",
        hrefLabel: "adamschiff.com",
        image: "/work/schiff-desktop.jpg",
        imageAlt: "Adam Schiff for Senate homepage with a Spanish language toggle",
        points: [
          "Full English and Spanish versions, with language tags set so screen readers switch voices.",
          "Accessible navigation, donation amount buttons and form validation from our shared platform.",
          "Launched on that platform in a fraction of the time a custom build took.",
        ],
      },
      {
        id: "onpoint",
        name: "OnPoint Community Credit Union",
        context: "PixelSpoke",
        href: "https://www.onpointcu.com/",
        hrefLabel: "onpointcu.com",
        image: "/work/onpoint-desktop.jpg",
        imageAlt: "OnPoint Community Credit Union homepage with an online banking login",
        points: [
          "Loan calculators and rate comparison tools in Vue that work without a mouse.",
          "Accessibility standards for online banking entry points, navigation and rate tables, which became the agency default.",
          "Moved the site to Cloudflare and tuned the front end, cutting load times in half.",
        ],
      },
    ],
  },
  {
    slug: "senate-map",
    title: "Senate delegation map",
    meta: "Senate Majority PAC",
    summary:
      "An interactive map of every state's senators and the 2028 Senate races. It works with a mouse, a keyboard or a screen reader.",
    color: { tint: "#dde6ef", ink: "#083053" },
    tags: ["Data viz", "Accessibility", "Live demo"],
    card: {
      image: "/grabs/senate-preview.png",
      imageAlt: "Map of the United States with states shaded by whether they have a 2028 Senate race",
    },
    intro: [
      "Senate Majority PAC wanted a quick way for donors, press and organizers to see who represents each state and where the 2028 races are.",
      "Maps are often hard to use without a mouse, so I built this one to be usable without it from the start.",
    ],
    facts: [
      { label: "Role", value: "Front-end build" },
      { label: "Stack", value: "React, SVG" },
      {
        label: "Live site",
        value: "senatemajority.com/our-work",
        href: "https://senatemajority.com/our-work/",
      },
    ],
    pointsHeading: "What I did",
    points: [
      "Made each state on the map a focusable button, and added a dropdown with the same states for anyone who'd rather not use the map. The two stay in sync.",
      "Changes are announced to screen readers, so choosing a state reads out its senators.",
      "The panel shows both senators, when each is next up, and whether the state has a 2028 race.",
    ],
    demo: {
      heading: "Try the map",
      note: "Click a state, tab through them, or pick one from the menu.",
    },
  },
  {
    slug: "scott-perry-skincare",
    title: "Scott Perry Skincare",
    meta: "Campaign site, PA-10 · 2026",
    summary:
      "A satirical skincare brand about Rep. Scott Perry, ending in a checkout receipt that shows what his tariff votes cost. Concept, design and build.",
    color: { tint: "#ece4fb", ink: "#c2186b" },
    tags: ["Concept", "Design", "Build"],
    card: {
      image: "/grabs/skin-hero.png",
      imageAlt: "Scott Perry Skincare homepage styled like a skincare brand",
      position: "top",
    },
    intro: [
      "A two-page site for the race in Pennsylvania's 10th congressional district. Tariff policy is hard to make people care about, so the site borrows the look of a trendy skincare brand.",
      "The second page is a checkout receipt. It lists real products, shows what tariffs add to each one, estimates the cost per household, and compares Perry's record with his challenger's. Every number has a source.",
    ],
    facts: [
      { label: "Role", value: "Concept, page structure, design and build" },
      { label: "Stack", value: "HTML, CSS, Cloudflare Pages" },
    ],
    pointsHeading: "What I did",
    points: [
      "Worked out the concept and how the two pages flow from joke to argument.",
      "Designed both pages, with a small set of design tokens so changes stayed consistent.",
      "Built it in plain HTML and CSS on Cloudflare Pages, so it loads fast and could be updated quickly as the news moved.",
      "Sourced every price and claim on the receipt, including Yale Budget Lab household estimates.",
    ],
    demo: {
      heading: "Read the receipt",
      note: "Scroll inside the frame, or jump to a section.",
    },
  },
];

export function getProject(slug: string | undefined) {
  return PROJECTS.find((p) => p.slug === slug);
}

export const ROLES = [
  {
    org: "Community Tech Alliance",
    role: "Senior full-stack engineer",
    period: "2025–now",
    text: "Data tools for progressive organizations. I move data from TargetSmart and Action Network into the warehouse with Airflow, build React and Django apps with partner teams, and designed and built an AI data agent on Google's Agent Development Kit and MCP, on top of a Cube semantic layer.",
  },
  {
    org: "Voter Formation Project",
    role: "Lead full-stack engineer",
    period: "2022–2025",
    text: "Led the team behind voter registration and election tools used by millions of people, at 99.9% uptime through election traffic.",
    slug: "voter-formation-project" as ProjectSlug,
  },
  {
    org: "Authentic",
    role: "Director of technology",
    period: "2020–2022",
    text: "Ran a remote, international team that built 30+ campaign sites. Managed budget, hiring and contractors, and built the platform that cut launches from 1–2 months to about two weeks.",
    slug: "campaign-websites" as ProjectSlug,
  },
  {
    org: "PixelSpoke",
    role: "Lead frontend engineer",
    period: "2017–2020",
    text: "Calculators, pricing tools and Vue data visualizations for credit unions. Set the agency's accessibility standards and cut load times in half with Cloudflare and front-end tuning.",
  },
  {
    org: "Velocity and DealerSpike",
    role: "Web manager and frontend engineer",
    period: "2015–2017",
    text: "Started in support at DealerSpike and was writing front-end code within six months. Then managed a web and marketing team at Velocity.",
  },
];

export const SKILLS = [
  { label: "Front end", value: "React, TypeScript, Vue, Sass, Figma" },
  { label: "Back end", value: "Node, Python, Django REST, PHP, REST APIs" },
  { label: "Data", value: "SQL, BigQuery, dbt, Airflow, Firebase, Cube" },
  { label: "Infrastructure", value: "Kubernetes (GKE), GitHub Actions, Cloudflare, Vercel" },
  { label: "Accessibility", value: "WCAG 2.1 AA, ADA compliance" },
];
