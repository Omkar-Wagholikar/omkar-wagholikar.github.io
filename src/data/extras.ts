// Content for the Open Source, Research and Writing sections.
// Only PUBLIC repositories are listed. Intangles' private repos are deliberately not mentioned.

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "contributions", label: "Contributions" },
  { id: "writing", label: "Writing & Talks" },
  { id: "contact", label: "Contact" },
] as const;

// Flagship projects shown first (the same three your resume leads with).
export const FEATURED_PROJECTS = ["Project MAVIS", "BRAGS: Build your own RAGs", "Cloudrive"] as const;

export type PR = { title: string; url: string; state: "merged" | "open" | "closed" };

export const openSource: readonly {
  repo: string;
  blurb: string;
  prs: readonly PR[];
}[] = [
  {
    repo: "apache/datafusion",
    blurb: "Query engine written in Rust, built on Apache Arrow.",
    prs: [
      { title: "fix: treat missing Parquet null counts as zero for older parquet-rs writers", url: "https://github.com/apache/datafusion/pull/27546", state: "merged" },
      { title: "refactor: avoid redundant clones in optimizer rules", url: "https://github.com/apache/datafusion/pull/27544", state: "merged" },
      { title: "refactor: avoid redundant clones in planning and simplification", url: "https://github.com/apache/datafusion/pull/27029", state: "merged" },
    ],
  },
  {
    repo: "uutils/sed",
    blurb: "Cross-platform Rust rewrite of GNU sed.",
    prs: [
      { title: "perf: fast_regex: store literal needles in an Arc", url: "https://github.com/uutils/sed/pull/604", state: "merged" },
      { title: "feat: support back-references in byte mode", url: "https://github.com/uutils/sed/pull/602", state: "merged" },
    ],
  },
  {
    repo: "CircuitVerse/CircuitVerse",
    blurb: "Open-source platform for designing and simulating digital circuits.",
    prs: [
      { title: "fix: update manifest.js", url: "https://github.com/CircuitVerse/CircuitVerse/pull/7156", state: "merged" },
      { title: "refactor: use guard clause style for redirect", url: "https://github.com/CircuitVerse/CircuitVerse/pull/7147", state: "merged" },
      { title: "fix: correct typo in separator variable in base_controller pagination", url: "https://github.com/CircuitVerse/CircuitVerse/pull/7121", state: "merged" },
    ],
  },
  {
    repo: "axpdev-lab/aeroftp",
    blurb: "Cross-platform FTP/SFTP client.",
    prs: [
      { title: "feat(appearance): add scheduled day and night themes (co-author)", url: "https://github.com/axpdev-lab/aeroftp/pull/1116", state: "merged" },
      { title: "feat(security): add backend-confirmed Lock Now shortcut (co-author)", url: "https://github.com/axpdev-lab/aeroftp/pull/1117", state: "merged" },
      { title: "feat(gui): resizable connected Local/Remote divider with shared split logic (co-author)", url: "https://github.com/axpdev-lab/aeroftp/pull/1118", state: "merged" },
    ],
  },
];

export const research: readonly {
  title: string;
  publisher: string;
  href: string;
}[] = [
  {
    title: "MAVIS: End-to-End System for Image Provenance and Integrity Verification Using TEEs and Steganographic Techniques",
    publisher: "Springer Nature",
    href: "https://doi.org/10.1007/978-3-032-31230-3_27",
  },
  {
    title: "State of Media Provenance: A Brief Survey",
    publisher: "Springer Nature",
    href: "https://doi.org/10.1007/978-981-96-8350-5_31",
  },
  {
    title: "Nanomaterials used in Flexible Electronics: Recent Trends and Future Approaches",
    publisher: "Bentham Science",
    href: "https://doi.org/10.2174/1872212118666230519161338",
  },
  {
    title: "Role of Smart Wearables in Remote Patient Monitoring for Diabetes",
    publisher: "IJSREM",
    href: "https://doi.org/10.55041/ijsrem30235",
  },
  {
    title: "Innovative Programs in Higher Educational Institute: With Special Reference to Data Science",
    publisher: "Taylor & Francis",
    href: "https://doi.org/10.1201/9781003430469-24",
  },
  {
    title: "ChatGPT - Boon or Bane: A Study from Students Perspective",
    publisher: "IEEE Xplore",
    href: "https://doi.org/10.1109/incacct57535.2023.10141820",
  },
  {
    title: "Application of Wearables in Healthcare Management: Recent Trends and Futuristic Approach",
    publisher: "IEEE Xplore",
    href: "https://doi.org/10.1109/otcon56053.2023.10113968",
  },
  {
    title: "Recent Trends in Remote Healthcare Applications and Futuristic Approach",
    publisher: "IEEE Xplore",
    href: "https://doi.org/10.1109/otcon56053.2023.10113949",
  },
];

export const writing: readonly {
  id: string;
  title: string;
  blurb: string;
  posts: readonly { title: string; date: string; href: string }[];
}[] = [
  {
    id: "design-patterns",
    title: "Software Design Patterns",
    blurb: "The classic behavioural patterns, with Java examples and when to reach for each.",
    posts: [
      { title: "Strategy Pattern", date: "Sep 2025", href: "https://medium.com/@Omkar-Wagholikar/strategy-pattern-8868262c05e0" },
      { title: "Command Pattern", date: "Sep 2025", href: "https://medium.com/@Omkar-Wagholikar/command-pattern-a20972f8c448" },
      { title: "Observer Pattern", date: "Oct 2025", href: "https://medium.com/@Omkar-Wagholikar/observer-pattern-21c002b802b9" },
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems Deep Dive",
    blurb: "Replication, quorums and consensus algorithms, from first principles.",
    posts: [
      { title: "Durability and Replication", date: "Oct 2025", href: "https://medium.com/@Omkar-Wagholikar/what-is-replication-11a340ec74d9" },
      { title: "Single Leader Replication", date: "Oct 2025", href: "https://medium.com/@Omkar-Wagholikar/distributed-systems-deep-dive-single-leader-replication-0a96fb303036" },
      { title: "Leaderless Replication", date: "Oct 2025", href: "https://medium.com/@Omkar-Wagholikar/distributed-systems-deep-dive-leaderless-replication-8dcae33da6c9" },
      { title: "Paxos", date: "Oct 2025", href: "https://medium.com/@Omkar-Wagholikar/distributed-systems-deep-dive-paxos-cf6ef9761997" },
      { title: "Two-Phase Commit", date: "Nov 2025", href: "https://medium.com/@Omkar-Wagholikar/distributed-systems-deep-dive-two-phase-commit-08438e8cd3f5" },
    ],
  },
  {
    id: "standalone",
    title: "Standalone",
    blurb: "One-off posts.",
    posts: [
      { title: "One encoding to rule them all", date: "Nov 2025", href: "https://medium.com/@Omkar-Wagholikar/one-encoding-to-rule-them-all-8b525b64deb3" },
    ],
  },
];

// owner/repo for build-time star counts on project cards
/** Shown as the "Language" on a project instead of what GitHub detects as the repo's main language. */
export const PROJECT_LANGUAGE: Record<string, string> = {
  Cloudrive: "Go",
};

export const PROJECT_REPOS: Record<string, string> = {
  NightJournal: "Omkar-Wagholikar/NightJournal",
  "Project MAVIS": "Project-MAVIS/MAVIS",
  "BRAGS: Build your own RAGs": "Omkar-Wagholikar/brags",
  Cloudrive: "Omkar-Wagholikar/Cloudrive",
  "Termion: Terminal Emulator": "Omkar-Wagholikar/Termion",
  myDb: "Omkar-Wagholikar/myDb",
  "Orbital8: SIMD Gravity Simulator": "Omkar-Wagholikar/Orbital8",
  EduNexus: "Omkar-Wagholikar/EduNexus",
};
