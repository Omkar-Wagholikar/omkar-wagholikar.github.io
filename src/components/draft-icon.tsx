// Fine construction lines and a second pencil pass over the principal outline.
const marks = {
  about: "M5 21C5 12 19 12 19 21M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7ZM3 21H21",
  work: "M2 7H22V20H2ZM8 7V4H16V7M2 11L12 14L22 11M12 12V16",
  projects: "M12 2L22 7.5V17L12 22L2 17V7.5ZM2 7.5L12 13L22 7.5M12 13V22M7 5L17 10V15",
  contributions: "M8 5A3 3 0 1 1 2 5A3 3 0 1 1 8 5ZM8 19A3 3 0 1 1 2 19A3 3 0 1 1 8 19ZM5 8V16M12 6H16Q19 6 19 10V16M15 3L12 6L15 9M22 19A3 3 0 1 1 16 19A3 3 0 1 1 22 19Z",
  writing: "M3 21L5 10L15 5L20 10L14 19ZM3 21L10 14M13 12A1.6 1.6 0 1 1 9.8 12A1.6 1.6 0 1 1 13 12ZM14 4L17 1L23 7L20 10",
  contact: "M2 5H22V19H2ZM2 5L12 14L22 5M2 19L9 12M22 19L15 12",
  labs: "M8 2H16M10 2V9L3 21H21L14 9V2M7 14H17M14 6H17M14 9H17M7 19L9 16M10 19L12 16",
  pin: "M12 22Q4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10Z",
  moon: "M14 2A10 10 0 1 0 22 15A9 9 0 0 1 14 2ZM5 15L8 12M7 17L10 14M10 19L13 16",
  sun: "M18 12A6 6 0 1 1 6 12A6 6 0 1 1 18 12ZM12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4",
  chip: "M5 5H19V19H5ZM9 9H15V15H9ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22",
  server: "M2 4H22V11H2ZM2 13H22V20H2ZM5 8H8M5 16H8M16 9L18 6M16 18L18 15",
  arrow: "M3 21L21 3M7 3H21V17",
  down: "M12 1V22M4 14L12 22L20 14",
};

export function DraftIcon({ name, size = 20 }: { name: keyof typeof marks; size?: string | number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="draft-icon">
      <path d="M0 12H24M12 0V24" strokeDasharray="4 2 1 2" strokeWidth=".7" opacity=".46" />
      <path d={marks[name]} strokeWidth=".7" opacity=".43" transform="rotate(-3 12 12) translate(.65 .4)" />
      <path d={marks[name]} strokeWidth="1.55" />
    </svg>
  );
}
