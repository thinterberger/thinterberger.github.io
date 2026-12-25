import { repoStats } from "../lib/github";

type Repo = {
  name: string;
  description?: string; // overrides the GitHub description
  featured?: boolean;
  tags?: string[];
  bullets?: string[];
};

const repoList: Repo[] = [
  {
    name: "simple_lang_x86_compiler",
    description: "A compiler for a small toy language that emits x86 assembly.",
    featured: true,
    tags: ["Java", "x86", "compilers"],
    bullets: [
      "Hand-written lexer and recursive-descent parser",
      "Direct code generation to x86 assembly",
      "Small enough to read in an afternoon",
    ],
  },
  { name: "dotfiles", description: "Linux and editor setup, reproducible in one command.", tags: ["devtools"] },
  { name: "thinterberger.github.io", description: "This website. Astro, dark mode, almost no JavaScript.", tags: ["web"] },
];

// Fetched once per build; stats are simply missing when GitHub is unreachable.
export const repos = await Promise.all(
  repoList.map(async (r) => {
    const stats = await repoStats(r.name);
    return { ...r, ...stats, description: r.description ?? stats.description, url: `https://github.com/thinterberger/${r.name}` };
  }),
);

export const clientWork = [
  {
    name: "Nonna Anna — mobile app",
    description: "Subscription-based React Native/Expo app for Android and iOS with a TypeScript/Fastify, tRPC, and PostgreSQL backend, Keycloak auth, and automated CI/CD.",
    meta: "2023–now · freelance",
    links: [
      { label: "website", href: "https://www.nonna-anna.com/app/" },
      { label: "app store", href: "https://apps.apple.com/de/app/nonna-anna/id6612037948" },
      { label: "google play", href: "https://play.google.com/store/apps/details?id=nonnaanna.dib.app" },
    ],
  },
];
