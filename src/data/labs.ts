// The playable demos on /labs. Each one runs public/wasm/<wasm>, built by scripts/update-labs.sh.
const GITHUB = "https://github.com/Omkar-Wagholikar";

export type Lab = {
  slug: string;
  name: string;
  wasm: string;
  repo: string;
  tags: readonly string[];
  blurb: string;
  /** Wide (5:3) preview scene for the index tile. */
  image: string;
  notes: readonly string[];
  build: string;
};

export const LABS: readonly Lab[] = [
  {
    slug: "toy-grep",
    image: "/toy-grep.svg",
    name: "toy_grep",
    wasm: "toy_grep.wasm",
    repo: `${GITHUB}/toy_grep`,
    tags: ["Go", "Regex", "Backtracking"],
    blurb: "A small grep -E with its own regex parser and matcher. Edit the pattern or the text and it searches again.",
    notes: [
      "This is the **unmodified command-line program**. Each edit starts it again with your text as a file.",
      "Supports `^ $ . + ?`, `\\d \\w`, classes such as `[a-z]` and `[^0-9]`, groups and alternation inside groups. There is no `*` yet.",
    ],
    build: "git clone https://github.com/Omkar-Wagholikar/toy_grep && cd toy_grep\necho 'two dogs' | go run ./app -E '(cat|dog)s?'; echo $?",
  },
  {
    slug: "mydb",
    image: "/mydb-wide.svg",
    name: "myDb",
    wasm: "mydb.wasm",
    repo: `${GITHUB}/myDb`,
    tags: ["Rust", "B-tree", "Storage"],
    blurb: "A SQLite-inspired database. Type statements into its REPL and watch the 4 KB pages in its file split into a B-tree.",
    notes: [
      "The tree is drawn from the **bytes of the database file** the program writes, not from a copy kept by this page.",
      "One table with an id (0 to 127), a username and an email. Splitting internal nodes isn't written yet, so it stops when the root is full.",
    ],
    build: "git clone https://github.com/Omkar-Wagholikar/myDb && cd myDb\ncargo run -- test.db",
  },
  {
    slug: "bloom",
    image: "/bloom.svg",
    name: "Bloom_rs",
    wasm: "bloom.wasm",
    repo: `${GITHUB}/Bloom_rs`,
    tags: ["Rust", "SHA-256", "Probabilistic"],
    blurb: "A Bloom filter you can see inside. Add words, check others, and shrink it until it starts getting answers wrong.",
    notes: [
      "A **no** is always right. A **maybe** can be wrong, because other words may have filled the same slots.",
      "Each word is hashed with chained SHA-256, and each hash picks one slot.",
    ],
    build: "git clone https://github.com/Omkar-Wagholikar/Bloom_rs && cd Bloom_rs\ncargo run --bin repl -- 256 3",
  },
  {
    slug: "orbital8",
    image: "/orbital8.png",
    name: "Orbital8",
    wasm: "orbital8.wasm",
    repo: `${GITHUB}/Orbital8`,
    tags: ["C", "SIMD", "Physics"],
    blurb: "A gravity simulator limited to eight bodies, because eight floats fill one AVX register. Change their masses while it runs.",
    notes: [
      "The **same physics.h** as the desktop version. Its AVX calls are mapped to WebAssembly SIMD, and only the drawing is new.",
      "A planet with a mass of **0** feels gravity but doesn't pull on anything. A planet's own mass never changes how it falls, only how hard it pulls on the others.",
      "Restart keeps your masses, but the starting speeds always suit a sun of 400,000.",
      "Planet 1 is **thrown out within seconds** at the default masses. Its orbit is too tight for the fixed 1/60 s step, and with a step 4 times smaller it stays.",
    ],
    build: "git clone https://github.com/Omkar-Wagholikar/Orbital8 && cd Orbital8\nmake run   # needs raylib and a CPU with AVX2",
  },
];

/** Labs that run on a server instead of in the visitor's browser. They have no detail page here. */
export type HostedLab = {
  slug: string;
  name: string;
  repo: string;
  tags: readonly string[];
  blurb: string;
  /** Wide (5:3) preview scene for the index tile. */
  image: string;
  /** Where the tile's button goes. */
  href: string;
  cta: string;
  /** Short status shown on the preview, such as "API live". */
  status: string;
  /** Plain-language note about what is sent to the server. */
  privacy: string;
};

/** Base URL of the MAVIS processing API on Vercel. */
export const MAVIS_API = "https://mavis-processing.vercel.app";

/** Optional address of a separately hosted MAVIS web UI. If set, /labs/mavis/ embeds it instead of its own interface. */
export const MAVIS_UI_URL: string | null = null;

export const HOSTED: readonly HostedLab[] = [
  {
    slug: "mavis",
    name: "MAVIS",
    repo: "https://github.com/Project-MAVIS/MAVIS",
    tags: ["Python", "FastAPI", "Vercel"],
    blurb:
      "The watermarking service behind Project MAVIS: embed a payload into an image as a QR watermark and extract it again. " +
      "Pick an image, hide a short text in it and download the result, or read a text back out of a marked image. The API runs on Vercel, and the page links to its docs.",
    image: "/mavis.png",
    href: "/labs/mavis/",
    cta: "Open",
    status: MAVIS_UI_URL ? "Live" : "API live",
    privacy: "Runs on a server. Your image is sent to it. Up to 1.5 MP.",
  },
];
