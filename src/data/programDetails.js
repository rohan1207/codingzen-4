import { learningPrograms } from "@/data/programsPage";
import { programs as sitePrograms } from "@/data/site";

const detailsById = {
  junior: {
    slug: "junior",
    eyebrow: "CZ Junior · Ages 5+",
    headline: "Foundation for",
    headlineAccent: "logical thinking.",
    lead:
      "A playful first computer science track — sprites, stories, and clickable games that teach sequences, loops, and events without intimidation.",
    whoFor:
      "Curious beginners who love games, stories, and making things move on screen. Perfect as a first coding experience.",
    duration: "12–16 weeks",
    format: "1:1 or small group · Live mentors",
    outcomes: [
      "Build a playable Scratch game parents can open and try",
      "Think in sequences, conditions, and loops",
      "Present work with confidence in show-and-tell demos",
      "Develop creative problem-solving habits early",
    ],
    modules: [
      {
        title: "Sprites & stories",
        body: "Meet the stage, costumes, and sounds — tell a short interactive story.",
      },
      {
        title: "Motion & events",
        body: "Make characters react to clicks, keys, and messages between sprites.",
      },
      {
        title: "Loops & conditions",
        body: "Repeat actions and branch paths so games feel smart, not random.",
      },
      {
        title: "Game polish",
        body: "Score, levels, and playtesting — ship a mini-game friends can try.",
      },
    ],
    projects: [
      { title: "Story adventure", blurb: "Clickable scenes with dialogue and sound." },
      { title: "Catch-the-star", blurb: "A score-based arcade mini-game." },
      { title: "Maze runner", blurb: "Keyboard controls and win/lose states." },
    ],
    faqs: [
      {
        q: "Does my child need a laptop?",
        a: "A laptop or desktop with a browser works best. Tablets can work for Scratch with mentor guidance.",
      },
      {
        q: "Is this only Scratch?",
        a: "Scratch is the main studio — we also build logic habits that transfer into later Python and web tracks.",
      },
    ],
  },
  learner: {
    slug: "learner",
    eyebrow: "CZ Learner · Ages 9+",
    headline: "Learn technology for the",
    headlineAccent: "future.",
    lead:
      "The gentle jump from blocks to typed code — game ideas, small apps, and Python puzzles that feel like progress, not a wall.",
    whoFor:
      "Kids who’ve played with Scratch (or similar) and are ready for typed code, apps, and more ambitious projects.",
    duration: "16–20 weeks",
    format: "1:1 or small group · Live mentors",
    outcomes: [
      "Bridge Scratch instincts into Python syntax",
      "Ship tiny tools and games they’re proud of",
      "Debug with mentor cues instead of freezing",
      "Build a foundation for web and app tracks",
    ],
    modules: [
      {
        title: "Block → text bridge",
        body: "Map familiar Scratch ideas into Python — variables, loops, and functions.",
      },
      {
        title: "Python projects",
        body: "Quizzes, number games, and mini utilities that run in the terminal or simple GUIs.",
      },
      {
        title: "Apps & interfaces",
        body: "Intro to building interactive screens kids can click and share.",
      },
      {
        title: "Polish & portfolio",
        body: "Document one stronger project for parents, peers, and the next track.",
      },
    ],
    projects: [
      { title: "Quiz bot", blurb: "A Python quiz with score tracking." },
      { title: "Pixel doodle", blurb: "A small drawing or animation tool." },
      { title: "Game remake", blurb: "Rebuild a Scratch favorite in typed code." },
    ],
    faqs: [
      {
        q: "What if they haven’t done Scratch?",
        a: "We start with a short fitment and may recommend Junior first, or a bridge module for ready learners.",
      },
      {
        q: "Will they learn web too?",
        a: "Learner focuses on the block-to-text bridge and early apps; deeper web work continues in Explorer.",
      },
    ],
  },
  explorer: {
    slug: "explorer",
    eyebrow: "CZ Explorer · Ages 12+",
    headline: "Initiate an",
    headlineAccent: "entrepreneurial journey.",
    lead:
      "Interactive websites and product thinking — from first click handlers to demos parents screenshot and share.",
    whoFor:
      "Tweens and early teens ready for HTML, CSS, JavaScript, and shipping small live products.",
    duration: "16–24 weeks",
    format: "1:1 or small group · Live mentors",
    outcomes: [
      "Build pages that react to real user input",
      "Gain layout, style, and DOM fluency",
      "Ship tiny products, not just slide decks",
      "Practice pitching and explaining product choices",
    ],
    modules: [
      {
        title: "Web foundations",
        body: "Semantic HTML and CSS layouts that look intentional on phone and desktop.",
      },
      {
        title: "JavaScript interactivity",
        body: "Events, state, and DOM updates that make sites feel alive.",
      },
      {
        title: "Python & Unity intro",
        body: "Optional depth tracks — scripting and early game scenes for curious explorers.",
      },
      {
        title: "Product demos",
        body: "Host a live link, walk through the flow, and collect feedback like a young founder.",
      },
    ],
    projects: [
      { title: "Personal site", blurb: "A responsive portfolio page they own." },
      { title: "Interactive quiz", blurb: "JS-powered quiz with score and share." },
      { title: "Mini product", blurb: "A small tool or game hosted online." },
    ],
    faqs: [
      {
        q: "Do they need design skills?",
        a: "No — mentors teach layout basics. Curiosity and willingness to iterate matter more.",
      },
      {
        q: "Is Unity required?",
        a: "Unity is an optional path inside Explorer for students excited about games.",
      },
    ],
  },
  creator: {
    slug: "creator",
    eyebrow: "CZ Creator · Ages 14+",
    headline: "Transform ideas into",
    headlineAccent: "reality.",
    lead:
      "Serious builds for teens — apps, backends, and game worlds that belong in a portfolio colleges and peers notice.",
    whoFor:
      "Teens ready for longer projects, stronger tooling, and portfolio-ready products with mentor coaching.",
    duration: "20–28 weeks",
    format: "1:1 preferred · Mentor pairing",
    outcomes: [
      "Ship a portfolio piece friends can try",
      "Work with Node, Python, or Unity at a real depth",
      "Architect, test, and iterate with mentor reviews",
      "Present work clearly to parents, peers, or panels",
    ],
    modules: [
      {
        title: "Scope & architecture",
        body: "Pick a portfolio piece, break it into milestones, and plan with mentors.",
      },
      {
        title: "Full-stack foundations",
        body: "APIs, data, and frontends — enough Node/Python to ship a real tool.",
      },
      {
        title: "Unity / advanced apps",
        body: "Optional deep tracks — 3D scenes, physics feel, or richer product builds.",
      },
      {
        title: "Ship & present",
        body: "Export, host, document, and demo — the finish that makes work portfolio-ready.",
      },
    ],
    projects: [
      { title: "Web app", blurb: "A useful tool with login or saved state." },
      { title: "Unity scene", blurb: "A playable level with polish and feel." },
      { title: "API + client", blurb: "A small full-stack product teens can demo." },
    ],
    faqs: [
      {
        q: "Is this only for advanced students?",
        a: "Fitment comes first. Many Explorers graduate into Creator; we place based on readiness, not age alone.",
      },
      {
        q: "Can this help with college portfolios?",
        a: "Yes — we emphasize shippable work, clear write-ups, and demos that stand on their own.",
      },
    ],
  },
};

export const programSlugs = ["junior", "learner", "explorer", "creator"];

const nextBySlug = {
  junior: { label: "Continue to CZ Learner", href: "/programs/learner" },
  learner: { label: "Continue to CZ Explorer", href: "/programs/explorer" },
  explorer: { label: "Continue to CZ Creator", href: "/programs/creator" },
  creator: { label: "Explore all programs", href: "/programs" },
};

export function getProgramDetail(slug) {
  const base = learningPrograms.find((p) => p.id === slug);
  const site = sitePrograms.find((p) => p.id === slug);
  const detail = detailsById[slug];
  if (!base || !detail) return null;

  return {
    ...base,
    focus: site?.focus,
    outcome: site?.outcome,
    body: site?.body ?? base.body,
    stack: site?.stack ?? [],
    highlights: site?.highlights ?? detail.outcomes.slice(0, 3),
    loop: site?.loop ?? [],
    ...detail,
    name: base.name,
    ages: base.ages,
    image: base.image,
    tint: base.tint,
    colorAccent: base.accent,
    href: `/programs/${slug}`,
    nextLabel: nextBySlug[slug]?.label ?? "Explore all programs",
    nextHref: nextBySlug[slug]?.href ?? "/programs",
  };
}

export function getAllProgramDetails() {
  return programSlugs.map((slug) => getProgramDetail(slug)).filter(Boolean);
}
