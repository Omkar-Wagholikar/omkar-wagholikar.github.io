"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Chip, FIELD, Label, TILE } from "./ui";
import { useWasi } from "./use-wasi";

const SIZES = [64, 256, 1024];
const START = ["rust", "go", "kafka", "sqlite", "redis"];

export function BloomDemo() {
  const run = useWasi();
  const [size, setSize] = useState(256);
  const [hashes, setHashes] = useState(3);
  const [words, setWords] = useState(START);
  const [word, setWord] = useState("python");
  const [slots, setSlots] = useState("");
  const [probe, setProbe] = useState(""); // the slots this one word maps to
  const [maybe, setMaybe] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const clean = word.trim();

  useEffect(() => {
    let stale = false;
    const exec = async (lines: string[]) =>
      (await run({ url: "/wasm/bloom.wasm", args: ["repl", String(size), String(hashes)], stdin: lines.join("\n") + "\n" })).stdout.trim().split("\n");
    (async () => {
      try {
        const filled = await exec([...words.map((w) => `add ${w}`), "slots", ...(clean ? [`check ${clean}`] : [])]);
        const alone = clean ? await exec([`add ${clean}`, "slots"]) : [];
        if (stale) return;
        setSlots(filled[words.length]);
        setMaybe(clean ? filled[words.length + 1].startsWith("maybe") : null);
        setProbe(alone[1] ?? "");
        setError("");
      } catch (e) {
        if (!stale) setError((e as Error).message);
      }
    })();
    return () => {
      stale = true;
    };
  }, [run, size, hashes, words, clean]);

  const add = () => {
    if (clean && !words.includes(clean)) setWords([...words, clean]);
  };
  const lit = slots.split("1").length - 1;
  const wrong = maybe && !words.includes(clean);
  const chance = slots ? (lit / slots.length) ** hashes * 100 : 0;

  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_19rem]">
      <div className={cn(TILE, "p-5")}>
        <Label aside={`${lit} of ${size} filled`}>Slots</Label>
        <div
          role="img"
          aria-label={`${lit} of ${size} slots are filled`}
          className={cn("grid", size === 1024 ? "gap-px" : "gap-1")}
          style={{ gridTemplateColumns: `repeat(${size === 64 ? 8 : size === 256 ? 16 : 32}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: size }, (_, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-[3px] transition-colors duration-300",
                slots[i] === "1" ? "bg-[hsl(var(--brand)/0.75)]" : "bg-muted",
                probe[i] === "1" && "ring-2 ring-foreground",
              )}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Outlined: the slots for the word in the box.</p>
      </div>

      <div className="space-y-3">
        <form
          className={cn(TILE, "p-5")}
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <label>
            <Label>Word</Label>
            <input value={word} onChange={(e) => setWord(e.target.value)} maxLength={40} spellCheck={false} autoCapitalize="off" className={FIELD} />
          </label>
          <div aria-live="polite" className="mt-4 min-h-[4.5rem]">
            {error ? (
              <p className="text-sm text-destructive">{error}</p>
            ) : maybe === null ? (
              <p className="text-sm text-muted-foreground">Type a word to check it.</p>
            ) : (
              <>
                <p className="font-display text-2xl font-bold tracking-tight">{maybe ? "Maybe" : "No"}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {wrong ? "Wrong! It was never added, but its slots are all taken." : maybe ? "It was added, and all its slots are filled." : "At least one of its slots is empty, so it was never added."}
                </p>
              </>
            )}
          </div>
          <button type="submit" disabled={!clean || words.includes(clean)} className="mt-3 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0">
            Add it
          </button>
        </form>

        <div className={cn(TILE, "space-y-4 p-5")}>
          <div>
            <Label>Size</Label>
            <div className="flex gap-1.5">
              {SIZES.map((s) => (
                <Chip key={s} active={s === size} onClick={() => setSize(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </div>
          <label className="block">
            <Label aside={hashes}>Hashes per word</Label>
            <input type="range" min={1} max={8} value={hashes} onChange={(e) => setHashes(Number(e.target.value))} className="w-full accent-[hsl(var(--brand))]" />
          </label>
          <p className="border-t border-dashed pt-3 text-sm text-muted-foreground">
            Chance of a wrong maybe: <strong className="font-semibold tabular-nums text-foreground">{chance < 0.01 ? "under 0.01" : chance.toFixed(2)}%</strong>
          </p>
        </div>
      </div>

      <div className={cn(TILE, "p-5 md:col-span-2")}>
        <Label aside={`${words.length} words`}>Added</Label>
        <div className="flex flex-wrap gap-1.5">
          {words.map((w) => (
            <Chip key={w} onClick={() => setWord(w)}>
              {w}
            </Chip>
          ))}
          <Chip onClick={() => setWords((ws) => [...ws, ...Array.from({ length: 20 }, (_, i) => `word${ws.length + i}`)])}>+ 20 words</Chip>
          <Chip onClick={() => setWords([])}>Clear</Chip>
        </div>
      </div>
    </div>
  );
}
