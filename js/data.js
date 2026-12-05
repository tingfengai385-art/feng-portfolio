/* =========================================================
   PORTFOLIO CONTENT — edit this file to update the website.
   - Add a project: copy one { ... } block inside "projects".
   - Images: put files in /images and set cover: "images/name.jpg".
     Leave cover empty ("") to show a generated pattern instead.
   ========================================================= */

const SITE = {
  name: "Chew Ting Feng",
  role: "Architecture student · Singapore Polytechnic, School of ABE",
  intro: "I design architecture as a system: read the context, then shape experience and technology into a balanced whole.",
  email: "tingfeng385@gmail.com",
  linkedin: "https://www.linkedin.com/in/chewtingfeng/",
};

const PHILOSOPHY = {
  title: "CE2T",
  statement:
    "Observe and Understand first, then turn needs into Experience that can be felt and Technology that can be built, finding the best fit within a Ternary balance.",
  sub: "Architecture has no absolute answers, only choices that hold up within the grey area.",
  pillars: [
    { key: "C", name: "Context", role: "Input", q: "What does the user truly need?" },
    { key: "E", name: "Experiential", role: "Output", q: "How will people feel this space?" },
    { key: "T", name: "Technical", role: "Output", q: "Can it be built, run, maintained and last?" },
    { key: "T", name: "Ternary", role: "Way of judging", q: "Where is the grey area between the extremes?" },
  ],
  beliefs: [
    { t: "Decompose, recompose", d: "Break the problem into systems, then rebuild it with soul." },
    { t: "No binaries", d: "Read every decision through three states." },
    { t: "Equal partners", d: "Experience gives meaning; technology makes it last." },
    { t: "Judgment decides", d: "Data informs. Choose the best fit, not the best data." },
    { t: "One line, one image", d: "If it can't be said simply, it isn't integrated." },
  ],
};

const WORKFLOW = [
  { n: 1, name: "Understanding", note: "Brief, users and real needs" },
  { n: 2, name: "Concept & rules", note: "One-sentence concept, compliance" },
  { n: 3, name: "Track", note: "Set up the tracking system" },
  { n: 4, name: "Research & analysis", note: "Site, users, case studies" },
  { n: 5, name: "Decide parameters", note: "What to control, in ternary ranges" },
  { n: 6, name: "Parameters to data", note: "Numbers, graphs, charts to compare" },
  { n: 7, name: "Massing & optimisation", note: "Options, then the best fit" },
  { n: 8, name: "Spatial & interior", note: "Experiential design" },
  { n: 9, name: "Structure & facade", note: "Technical design" },
  { n: 10, name: "Compliance", note: "Singapore authority requirements" },
];

const CATEGORIES = [
  {
    id: "archi",
    title: "Architecture",
    blurb: "Buildings and spaces designed through the CE2T workflow.",
    projects: [
      { id: "strata-shoal", title: "Strata Shoal", year: "", tags: [], summary: "", body: [], cover: "" },
      {
        id: "marsception",
        title: "Marsception: AetherScape · The Fluid Hill",
        year: "2024",
        tags: ["Mars habitat", "Research-led", "3D model"],
        summary: "AetherScape, The Fluid Hill: a self-sustaining habitat for life on Mars, built from research into its environment.",
        body: [],
        cover: "images/marsception/cover.jpg",
        story: "marsception",
      },
      {
        id: "frame-adventure",
        title: "SPY1_Frame Adventure: House of Photographer",
        year: "2024",
        tags: ["House", "Biophilic", "Bioclimatic"],
        summary: "A house for a sneaker-collecting product photographer that balances potluck gatherings with solitary drone flying, organised around a central nature space.",
        body: [],
        cover: "images/frame-adventure/ext-front.jpg",
        story: "frame-adventure",
      },
      {
        id: "forge",
        title: "SPY2_Residential: Forge within Ordinary",
        year: "2025",
        tags: ["Residential", "Live-work", "Joo Chiat"],
        summary: "A creative live-work development in Joo Chiat with road-facing studios, a kinetic majolica facade and tree-like meeting pods at its core.",
        body: [],
        cover: "images/forge/hero.jpg",
        story: "forge",
      },
    ],
  },
  {
    id: "product",
    title: "Product Design",
    blurb: "Objects and digital tools designed with the same ternary thinking.",
    projects: [],
  },
  {
    id: "research",
    title: "Observation & Research",
    blurb: "Field observation and research papers.",
    projects: [],
  },
];
