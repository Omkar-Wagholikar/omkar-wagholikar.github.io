"use client";

import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chip, Label, TILE } from "./ui";
import { useWasi } from "./use-wasi";

const DB = "test.db";
const PAGE = 4096;
const CELL = 264; // key and row, from src/constants.rs
const HEADER = 14;

type Page = { page: number; leaf: boolean; keys: number[]; children: number[] };

/** Reads one 4 KB page straight from the database file. */
function readPage(db: Uint8Array, page: number): Page {
  const view = new DataView(db.buffer, db.byteOffset + page * PAGE, PAGE);
  const leaf = view.getUint8(0) === 1;
  const count = view.getInt32(6, true);
  const at = (i: number, offset: number) => view.getInt32(HEADER + offset + i * (leaf ? CELL : 8), true);
  const each = Array.from({ length: count }, (_, i) => i);
  return {
    page,
    leaf,
    keys: each.map((i) => at(i, leaf ? 0 : 4)),
    children: leaf ? [] : [...each.map((i) => at(i, 0)), view.getInt32(10, true)],
  };
}

function PageBox({ data, root }: { data: Page; root?: boolean }) {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="flex justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          Page {data.page}
          {root && " · root"}
        </span>
        <span>{data.leaf ? "leaf" : "internal"}</span>
      </p>
      <ul className="mt-2 flex flex-wrap gap-1">
        {data.keys.map((k) => (
          <li
            key={k}
            className={cn(
              "rounded border px-1.5 font-mono text-[11px] tabular-nums",
              data.leaf ? "border-[hsl(var(--brand)/0.35)] bg-[hsl(var(--brand)/0.08)] text-[hsl(var(--brand))]" : "border-foreground/30",
            )}
          >
            {data.leaf ? k : `≤ ${k}`}
          </li>
        ))}
        {data.keys.length === 0 && <li className="text-xs text-muted-foreground">empty</li>}
      </ul>
    </div>
  );
}

/** "Executed." eight times in a row reads better as one line. */
const collapse = (output: string) =>
  output
    .split("\n")
    .reduce<{ line: string; n: number }[]>((all, line) => {
      const last = all[all.length - 1];
      if (last?.line.trim() === line.trim()) last.n++; // the last line has lost its trailing space
      else all.push({ line, n: 1 });
      return all;
    }, [])
    .map(({ line, n }) => (n > 1 ? `${line.trim()} ×${n}` : line))
    .join("\n");

type Entry = { input: string; output: string; failed?: boolean };

export function MyDbDemo() {
  const run = useWasi();
  const [db, setDb] = useState<Uint8Array>(() => new Uint8Array());
  const [log, setLog] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const history = useRef<{ items: string[]; at: number }>({ items: [], at: 0 });
  const screen = useRef<HTMLDivElement>(null);

  // Every statement is one real run of the program against the saved file, ended with .exit so it writes its pages.
  const exec = useCallback(
    async (file: Uint8Array, statements: string[], label = statements.join("\n")) => {
      setBusy(true);
      let entry: Entry;
      try {
        const r = await run({ url: "/wasm/mydb.wasm", args: ["mydb", DB], stdin: [...statements, ".exit", ""].join("\n"), files: file.length ? { [DB]: file } : {} });
        const output = r.stdout.replaceAll("dbv1 > ", "").trimEnd();
        entry = r.code === 0 ? { input: label, output: collapse(output) } : { input: label, output: `${collapse(output || r.stderr.trim())}\n(exit ${r.code}, nothing was saved)`, failed: true };
        if (r.code === 0) setDb(r.files[DB]);
      } catch (e) {
        entry = { input: label, output: (e as Error).message, failed: true };
      }
      setLog((l) => [...l, entry]);
      setBusy(false);
    },
    [run],
  );

  const reset = useCallback(() => {
    setLog([]);
    void exec(new Uint8Array(), ["insert 1 ada ada@example.com", "insert 2 linus linus@example.com", "select"]);
  }, [exec]);

  useEffect(reset, [reset]);
  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [log]);

  const pages = db.length / PAGE;
  const root = pages > 0 ? readPage(db, 0) : null;
  const leaves = root ? (root.leaf ? [] : root.children.map((c) => readPage(db, c))) : [];
  const keys = root ? (root.leaf ? root.keys : leaves.flatMap((l) => l.keys)) : [];

  const submit = (statement: string) => {
    if (!statement.trim() || busy) return;
    history.current.items.push(statement);
    history.current.at = history.current.items.length;
    setInput("");
    void exec(db, [statement]);
  };

  const insertMany = () => {
    const free = Array.from({ length: 127 }, (_, i) => i + 1).filter((id) => !keys.includes(id)).slice(0, 8);
    void exec(db, free.map((id) => `insert ${id} user${id} user${id}@example.com`), `insert ${free.length} rows, ids ${free[0]} to ${free[free.length - 1]}`);
  };

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className={cn(TILE, "flex flex-col p-5")}>
        <Label aside={DB}>REPL</Label>
        <div ref={screen} aria-live="polite" className="h-80 overflow-auto rounded-lg border bg-background p-4 font-mono text-[13px] leading-6">
          {log.map((e, i) => (
            <div key={i} className="mb-2 whitespace-pre-wrap break-words">
              {e.input.split("\n").map((line, j) => (
                <p key={j}>
                  <span className="select-none text-[hsl(var(--brand))]">dbv1 &gt; </span>
                  {line}
                </p>
              ))}
              <p className={e.failed ? "text-destructive" : "text-muted-foreground"}>{e.output}</p>
            </div>
          ))}
        </div>
        <form
          className="mt-3 flex items-center gap-2 rounded-lg border bg-background px-4 font-mono text-sm focus-within:border-[hsl(var(--brand)/0.6)]"
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <span aria-hidden className="shrink-0 select-none text-[hsl(var(--brand))]">dbv1 &gt;</span>
          <input
            aria-label="Statement"
            value={input}
            placeholder="insert 3 grace grace@example.com"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              const h = history.current;
              h.at = Math.max(0, Math.min(h.items.length, h.at + (e.key === "ArrowUp" ? -1 : 1)));
              setInput(h.items[h.at] ?? "");
            }}
            spellCheck={false}
            autoCapitalize="off"
            className="w-full bg-transparent py-2.5 outline-none placeholder:text-muted-foreground/50"
          />
        </form>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Chip disabled={busy} onClick={insertMany}>insert 8 rows</Chip>
          <Chip disabled={busy} onClick={() => submit("select")}>select</Chip>
          <Chip disabled={busy} onClick={() => submit(".btree")}>.btree</Chip>
          <Chip disabled={busy} onClick={reset}>start over</Chip>
        </div>
      </div>

      <div className={cn(TILE, "p-5")}>
        <Label aside={`${pages} × 4 KB`}>B-tree on disk</Label>
        {root && <PageBox data={root} root />}
        {leaves.length > 0 && (
          <div className="ml-3 mt-2 space-y-2 border-l-2 border-dotted border-[hsl(var(--brand)/0.45)] pl-3">
            {leaves.map((l) => (
              <PageBox key={l.page} data={l} />
            ))}
          </div>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          {root?.leaf ? "Everything fits in one page. Insert more rows to make it split." : "Each key in the root is the largest id in the page below it."}
        </p>
      </div>
    </div>
  );
}
