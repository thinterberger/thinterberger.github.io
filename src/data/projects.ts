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
  { name: "client: logistics api", description: "Integration layer connecting 6 carrier APIs for a logistics company.", meta: "2025 · private" },
  { name: "client: payments sync", description: "Reconciliation service keeping a shop and its payment provider in sync.", meta: "2024 · private" },
];

export const languageColors: Record<string, string> = {
  Java: "#b07219", Go: "#00add8", TypeScript: "#3178c6", JavaScript: "#f1e05a", Python: "#3572a5",
  Shell: "#89e051", Lua: "#000080", Astro: "#ff5a03", C: "#555555", Assembly: "#6e4c13",
};
