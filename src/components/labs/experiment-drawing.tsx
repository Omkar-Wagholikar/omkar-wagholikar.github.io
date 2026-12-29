import { useId } from "react";

export function ExperimentDrawing({ slug }: { slug: string }) {
  const hatch = useId();
  const shade = `url(#${hatch})`;
  const red = "var(--red)";
  return (
    <svg className="experiment-drawing" viewBox="0 0 200 120" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <defs>
        <pattern id={hatch} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0V4" strokeWidth="1.6" stroke="currentColor" />
        </pattern>
      </defs>
      <path d="M5 60H195M100 3V117M14 16H186V104H14Z" strokeWidth=".65" strokeDasharray="8 3 1 3" opacity=".47" />
      <path d="M8 16H20M14 10V22M180 104H192M186 98V110" stroke={red} />
      {slug === "orbital8" && (
        <g transform="translate(100 60) rotate(-24)">
          <circle r="41" strokeDasharray="3 4" />
          <ellipse rx="82" ry="29" />
          <ellipse rx="66" ry="19" transform="rotate(52)" />
          <circle r="19" fill="var(--paper)" />
          <circle r="19" fill={shade} />
          <circle cx="82" r="5" fill={red} stroke={red} />
          <circle cx="-56" cy="21" r="4" fill="currentColor" />
        </g>
      )}
      {slug === "mavis" && (
        <g transform="translate(100 60)">
          <path d="M-70-28H70V40H-70ZM-48-28L-39-43H-8L2-28M43-18H61V-9H43Z" />
          <circle r="37" fill="var(--paper)" /><circle r="37" fill={shade} />
          <circle r="30" fill="var(--paper)" />
          {Array.from({length:6}, (_,i) => <path key={i} d="M0-30L16 0" transform={`rotate(${60*i})`} />)}
          <circle r="8" stroke={red} /><path d="M-12 0H12M0-12V12" stroke={red} />
        </g>
      )}
      {slug === "toy-grep" && (
        <g>
          {[30,44,58,72,86].map((y,i) => <path key={y} d={`M30 ${y}h${i%2 ? 92 : 119}`} strokeDasharray="13 4 7 4 24 4" />)}
          <path d="M107 79L149 106L157 95L116 69Z" fill={shade} />
          <circle cx="88" cy="51" r="34" fill="var(--paper)" /><circle cx="88" cy="51" r="30" />
          <text x="88" y="56" textAnchor="middle" fontFamily="monospace" fontSize="16" stroke="none" fill={red}>[a-z]</text>
        </g>
      )}
      {slug === "bloom" && (
        <g>
          <path d="M67 30L46 77M100 30L118 77M133 30L154 77M100 30L46 77M67 30L154 77" stroke={red} />
          {[67,100,133].map(x => <circle key={x} cx={x} cy="25" r="6" fill="var(--paper)" />)}
          {Array.from({length:8}, (_,i) => <rect key={i} x={28+i*18} y="77" width="18" height="21" fill={[1,5,7].includes(i) ? shade : "none"} />)}
        </g>
      )}
      {slug === "mydb" && (
        <g>
          {[74,52,30].map(y => (
            <g key={y} transform={`translate(100 ${y})`}>
              <path d="M-54 0V17A54 14 0 0 0 54 17V0" fill="var(--paper)" />
              <path d="M-54 0V17Q-46 27-20 30V13Z" fill={shade} stroke="none" />
              <ellipse rx="54" ry="14" fill="var(--paper)" />
              <circle cx="34" cy="20" r="2.5" fill={red} stroke={red} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
