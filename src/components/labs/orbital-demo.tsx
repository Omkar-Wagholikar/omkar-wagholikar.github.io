"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Chip, FIELD, Label, TILE } from "./ui";

const TRAIL = 160;
const REACH = 62; // furthest orbit, in simulation units
const SPEEDS = [
  { label: "¼×", every: 4, steps: 1 },
  { label: "1×", every: 1, steps: 1 },
  { label: "4×", every: 1, steps: 4 },
];

const MASSES = [400000, 0, 0, 0, 300, 3, 0, 0]; // START_MASS in Orbital8's physics.h
const MAX_MASS = 1e9;

/** The mass someone typed, or null if it can't be used. */
const parseMass = (text: string) => {
  const mass = Number(text.replaceAll(",", ""));
  return text.trim() && mass >= 0 && mass <= MAX_MASS ? mass : null;
};

const radius = (mass: number) => Math.min(9, 2.5 + Math.log10(1 + mass));

type Orbital = { memory: WebAssembly.Memory; _initialize: () => void; reset: () => number; step: (n: number) => void };

/** The compiled simulation, shared by every mount. Going from the labs index (which shows a small copy)
 *  to the demo page then needs no second download or compile. A failed attempt is retried once. */
let compiled: Promise<WebAssembly.Module> | null = null;
function loadModule(): Promise<WebAssembly.Module> {
  compiled ??= (async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch("/wasm/orbital8.wasm");
        if (!res.ok) throw new Error(`Could not load the simulation (${res.status})`);
        return await WebAssembly.compile(await res.arrayBuffer());
      } catch (e) {
        lastError = e;
        await new Promise((r) => setTimeout(r, 400));
      }
    }
    throw lastError;
  })().catch((e) => {
    compiled = null; // let "try again" start over
    throw e;
  });
  return compiled;
}

/** The simulation on a canvas. `bare` is the version without controls, used on the labs index. */
export function OrbitalDemo({ bare = false, paused, className }: { bare?: boolean; paused?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState(bare ? 1 : 0);
  const [playing, setPlaying] = useState(true);
  const [round, setRound] = useState(0); // bump to restart
  const [error, setError] = useState("");
  const [gone, setGone] = useState(0); // bodies outside the picture
  const [fields, setFields] = useState(MASSES.map(String)); // what is in the boxes, valid or not
  const masses = useRef(MASSES); // what the simulation uses
  const live = useRef({ speed, playing });
  live.current = { speed, playing: paused === undefined ? playing : !paused };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0;
    let raf = 0;
    let closed = false;
    let outside = 0;
    setGone(0);
    let visible = true;
    let dirty = true;
    const resize = new ResizeObserver(() => { dirty = true; });
    resize.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    // Read the theme colours once, and again when the theme changes, instead of on every frame.
    let brand = "";
    let muted = "";
    let ink = "";
    const readColors = () => {
      dirty = true;
      const cs = getComputedStyle(el);
      brand = `hsl(${cs.getPropertyValue("--brand")})`;
      ink = cs.color;
      muted = `hsl(${cs.getPropertyValue("--muted-foreground")})`;
    };
    readColors();
    const theme = new MutationObserver(readColors);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    (async () => {
      const instance = await WebAssembly.instantiate(await loadModule(), {});
      if (closed) return;
      const sim = instance.exports as unknown as Orbital;
      sim._initialize();
      const at = sim.reset();
      const trails: [number, number][][] = Array.from({ length: 8 }, () => []);
      const read = () => new Float32Array(sim.memory.buffer, at, 40); // X, Y, Vx, Vy, masses
      const weigh = () => read().set(masses.current, 32); // step() reads the masses again every time
      weigh();
      const advance = () => {
        sim.step(1);
        const s = read();
        trails.forEach((t, i) => {
          t.push([s[i] - s[0], s[8 + i] - s[8]]); // relative to the sun, which drifts slowly
          if (t.length > TRAIL) t.shift();
        });
      };
      // Pictures that may never move get a head start, so there are orbits to look at.
      if (bare || !live.current.playing) for (let i = 0; i < TRAIL; i++) advance();

      const draw = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, bare ? 2 : Infinity);
        if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
          el.width = Math.round(w * dpr);
          el.height = Math.round(h * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const scale = Math.min(w, h) / 2 / REACH;
        const px = (x: number) => w / 2 + x * scale;
        const py = (y: number) => h / 2 - y * scale;
        ctx.strokeStyle = ctx.fillStyle = brand;
        const s = read();
        trails.forEach((t, i) => {
          if (i === 0) return;
          ctx.strokeStyle = bare && i !== 4 ? ink : brand;
          ctx.lineWidth = s[32 + i] > 0 ? 1.6 : 1;
          // Batch adjacent segments into short paths with a shared opacity.
          const batch = bare ? 10 : 4;
          for (let start = 0; start < t.length - 1; start += batch) {
            const end = Math.min(start + batch, t.length - 1);
            ctx.globalAlpha = ((start + end + 1) / (2 * t.length)) ** 2 * 0.55;
            ctx.beginPath();
            ctx.moveTo(px(t[start][0]), py(t[start][1]));
            for (let j = start + 1; j <= end; j++) ctx.lineTo(px(t[j][0]), py(t[j][1]));
            ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;
        for (let i = 0; i < 8; i++) {
          ctx.beginPath();
          ctx.fillStyle = bare && i !== 4 && i !== 0 ? ink : brand;
          const size = radius(s[32 + i]) * (bare ? 1.5 : 1);
          ctx.arc(px(s[i] - s[0]), py(s[8 + i] - s[8]), size, 0, Math.PI * 2);
          ctx.fill();
        }
        if (bare) return;
        ctx.font = "11px ui-monospace, Menlo, Consolas, monospace";
        ctx.fillStyle = muted;
        let out = 0;
        for (let i = 1; i < 8; i++) {
          const x = px(s[i] - s[0]);
          const y = py(s[8 + i] - s[8]);
          if (x < 0 || x > w || y < 0 || y > h) out++;
          ctx.fillText(String(i), x + radius(s[32 + i]) + 3, y - 4);
        }
        if (out !== outside) setGone((outside = out));
      };

      let lastMasses = masses.current;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const { every, steps } = SPEEDS[live.current.speed];
        const advancing = live.current.playing && frame++ % every === 0;
        if (!advancing && !dirty && masses.current === lastMasses) return;
        weigh();
        lastMasses = masses.current;
        if (advancing) for (let i = 0; i < steps; i++) advance();
        draw();
        dirty = false;
      };
      loop();
    })().catch((e) => !closed && setError((e as Error).message));

    return () => {
      closed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      resize.disconnect();
      theme.disconnect();
    };
  }, [round, bare]);

  const picture = (
    <canvas ref={canvas} role="img" aria-label="Eight bodies moving under gravity: a sun and seven planets" className={cn("block w-full", bare ? "h-72" : "h-[26rem]", className)} />
  );
  if (bare && error) return <span className="grid h-full place-content-center text-base">Open Orbital8 ↗</span>;
  if (bare) return picture;

  const setMass = (body: number, text: string) => {
    setFields((all) => all.map((old, i) => (i === body ? text : old)));
    const mass = parseMass(text);
    if (mass !== null) masses.current = masses.current.map((old, i) => (i === body ? mass : old));
  };
  const startOver = () => {
    masses.current = MASSES;
    setFields(MASSES.map(String));
    setRound((r) => r + 1);
  };

  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_15rem]">
      <div className={cn(TILE, "p-5")}>
        <Label aside={gone ? `${gone} of 7 planets out of view` : "seen from the sun"}>Simulation</Label>
        {error ? (
          <div className="grid h-[26rem] place-content-center justify-items-center gap-3 text-center">
            <p className="text-sm text-destructive">{error}</p>
            <Chip onClick={() => (setError(""), setRound((r) => r + 1))}>try again</Chip>
          </div>
        ) : (
          picture
        )}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Chip onClick={() => setPlaying((p) => !p)}>{playing ? "pause" : "play"}</Chip>
          <Chip onClick={() => setRound((r) => r + 1)}>restart</Chip>
          <span aria-hidden className="mx-1 h-4 border-l" />
          {SPEEDS.map((s, i) => (
            <Chip key={s.label} active={i === speed} aria-label={`Speed ${s.label}`} onClick={() => setSpeed(i)}>
              {s.label}
            </Chip>
          ))}
        </div>
      </div>
      <div className={cn(TILE, "p-5")}>
        <Label>Masses</Label>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
          {fields.map((text, i) => (
            <label key={i} className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="w-16 shrink-0 whitespace-nowrap">{i === 0 ? "Sun" : `Planet ${i}`}</span>
              <input
                value={text}
                inputMode="decimal"
                autoComplete="off"
                aria-invalid={parseMass(text) === null}
                onChange={(e) => setMass(i, e.target.value)}
                onBlur={() => setFields(masses.current.map(String))} // anything unusable goes back to the last good mass
                className={cn(FIELD, "min-w-0 px-2.5 py-1.5 text-[13px] text-foreground aria-[invalid=true]:border-destructive")}
              />
            </label>
          ))}
        </div>
        <p className="mt-3 text-pretty text-xs leading-relaxed text-muted-foreground">
          Changes apply as you type. Try 100000 for the sun and every planet escapes.
        </p>
        <Chip className="mt-3" onClick={startOver}>start over</Chip>
      </div>
    </div>
  );
}
