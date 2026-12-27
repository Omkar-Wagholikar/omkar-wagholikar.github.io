"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Chip, FIELD, Label, TILE } from "./ui";
import { useWasi, type RunResult } from "./use-wasi";

const TEXT = `one cat
two dogs
3 cows and 12 apples
the color of the sky
the colour of money
catalog no. 4021
a hotdog`;

const EXAMPLES = ["(cat|dog)s?$", "\\d+", "colou?r", "^the", "[a-c]at", "(\\d+ \\w+( and )?)+$"];

export function GrepDemo() {
  const run = useWasi();
  const [pattern, setPattern] = useState(EXAMPLES[0]);
  const [text, setText] = useState(TEXT);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const r = await run({
          url: "/wasm/toy_grep.wasm",
          args: ["toy_grep", "-E", pattern, "text.txt"],
          files: { "text.txt": new TextEncoder().encode(text) },
        });
        if (!stale) {
          setResult(r);
          setError(r.stderr.trim());
        }
      } catch (e) {
        if (!stale) setError((e as Error).message);
      }
    }, 120);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [pattern, text, run]);

  // The program prints matching lines in order, so walk both lists together.
  const printed = result?.stdout.split("\n") ?? [];
  let next = 0;
  const lines = text.split("\n").map((line) => {
    const hit = next < printed.length - 1 && printed[next] === line;
    if (hit) next++;
    return { line, hit };
  });

  return (
    <div className="space-y-3">
      <div className={cn(TILE, "p-5")}>
        <label>
          <Label>Pattern</Label>
          <input value={pattern} onChange={(e) => setPattern(e.target.value)} spellCheck={false} autoCapitalize="off" className={cn(FIELD, "text-base")} />
        </label>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {EXAMPLES.map((p) => (
            <Chip key={p} active={p === pattern} onClick={() => setPattern(p)}>
              {p}
            </Chip>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <label className={cn(TILE, "flex flex-col p-5")}>
          <Label>text.txt</Label>
          <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} rows={9} className={cn(FIELD, "flex-1 resize-y leading-7")} />
        </label>
        <div className={cn(TILE, "p-5")}>
          <Label aside={error ? "" : `${next} of ${lines.length} lines`}>Matches</Label>
          <div aria-live="polite">
            {error ? (
              <p className="py-2 font-mono text-sm text-destructive">{error}</p>
            ) : (
              <ol className="overflow-x-auto py-2 font-mono text-sm leading-7">
                {lines.map(({ line, hit }, i) => (
                  <li key={i} className={cn("flex gap-3 whitespace-pre rounded px-2", hit ? "bg-[hsl(var(--brand)/0.1)] text-foreground" : "text-muted-foreground/50")}>
                    <span className={cn("select-none tabular-nums", hit ? "text-[hsl(var(--brand))]" : "opacity-60")}>{i + 1}</span>
                    {line || " "}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>

      <p className="overflow-x-auto whitespace-pre font-mono text-xs text-muted-foreground">
        $ toy_grep -E &apos;{pattern}&apos; text.txt
        {result && !error && <span>{"   "}exit {result.code} · {Math.round(result.ms)} ms</span>}
      </p>
    </div>
  );
}
