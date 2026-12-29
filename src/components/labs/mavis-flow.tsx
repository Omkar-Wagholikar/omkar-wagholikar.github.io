"use client";

import { Pause, Play } from "lucide-react";
import { useId, useState } from "react";
import styles from "./mavis-flow.module.css";

// Version 1, error correction H, byte payload "hello". Fixed artwork needs no QR runtime.
const qrPath = [
  "111111101101101111111",
  "100000100101101000001",
  "101110100001001011101",
  "101110101101101011101",
  "101110100100101011101",
  "100000100100101000001",
  "111111101010101111111",
  "000000000010100000000",
  "001011101011010001001",
  "010110001001110000011",
  "110010101010010011111",
  "000101000010000000010",
  "000110101101011010000",
  "000000001111010100111",
  "111111100110010100111",
  "100000101000101110000",
  "101110101101100100011",
  "101110100101000100110",
  "101110101110001010101",
  "100000100010010010010",
  "111111100110001100011",
].map((row, y) => Array.from(row, (bit, x) => bit === "1" ? `M${x} ${y}h1v1h-1Z` : "").join("")).join("");

function Landscape({ marked = false }: { marked?: boolean }) {
  const id = useId();
  const hatch = `url(#${id})`;
  return (
    <svg viewBox="0 0 180 140" fill="none" stroke="currentColor" strokeWidth="1.2">
      <defs>
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
          <path d="M0 0V4" strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect x="10" y="10" width="160" height="120" fill="var(--paper)" />
      <path d="M2 10H20M10 2V20M160 10H178M170 2V20M2 130H20M10 120V138M160 130H178M170 120V138" stroke="var(--red)" />
      <path d="M10 50H170M10 90H170M63 10V130M117 10V130" strokeDasharray="5 3 1 3" opacity=".28" />
      <circle cx="125" cy="48" r="19" fill="var(--red)" stroke="none" />
      <path d="M20 39H55M43 33H76M30 44H42M145 29H159" opacity=".5" />
      <path d="M82 94L119 57L131 69L145 56L170 77V94Z" fill="var(--paper)" />
      <path d="M119 57L131 69L111 90H103ZM145 56L170 77V94H156Z" fill={hatch} />
      <path d="M10 81L33 61L43 67L73 32L114 79L126 74L149 94H10Z" fill="var(--paper)" />
      <path d="M73 32L114 79L126 74L149 94H83L92 83L76 68L81 61L69 54ZM10 81L33 61L25 79L10 91Z" fill={hatch} />
      <path d="M43 67L25 86M51 58L62 55L65 62L75 49M55 73L42 90M10 94H170M28 100H74M93 100H153M55 106H117M132 106H145M35 112H56M73 114H100M101 122H124" />
      {marked && (
        <>
          <g className={styles.hiddenLayer} transform="translate(48 28)">
            <rect x="-5" y="-5" width="94" height="94" fill="var(--paper)" stroke="none" />
            <path d={qrPath} transform="scale(4)" stroke="none" fill="var(--ink)" />
          </g>
          <path className={styles.scan} d="M6 12H174" stroke="var(--red)" strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
}

export function MavisFlow() {
  const [paused, setPaused] = useState(false);
  return (
    <figure className={styles.figure} data-paused={paused}>
      <div className={styles.flow} aria-hidden>
        <div className={styles.stage}>
          <Landscape />
          <span>Image + “hello”</span>
        </div>
        <div className={styles.connector}>Embed<i /></div>
        <div className={styles.stage}>
          <Landscape marked />
          <span>Marked PNG</span>
        </div>
        <div className={`${styles.connector} ${styles.extract}`}>Extract<i /></div>
        <div className={styles.stage}>
          <svg viewBox="0 0 180 140" fill="none" stroke="currentColor">
            <path d="M30 44V28H46M134 28H150V44M30 96V112H46M134 112H150V96" strokeWidth="1.5" />
            <path d="M16 90H164M16 55H164" strokeDasharray="4 3" opacity=".35" />
            <g className={styles.output}>
              <text x="90" y="85" textAnchor="middle" fontSize="38" fontFamily="var(--font-mono)" stroke="none" fill="var(--red)">hello</text>
            </g>
          </svg>
          <span>Recovered text</span>
        </div>
      </div>
      <figcaption>
        <span>MAVIS hides “hello” in the image as a QR watermark. The pattern is shown here for illustration. Extracting it from the PNG recovers the text.</span>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play watermark animation" : "Pause watermark animation"}>
          {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
          {paused ? "Play" : "Pause"}
        </button>
      </figcaption>
    </figure>
  );
}
