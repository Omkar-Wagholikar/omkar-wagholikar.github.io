import { File, OpenFile, PreopenDirectory, WASI } from "@bjorn3/browser_wasi_shim";
import type { RunRequest } from "./use-wasi";

// Runs a WASI command-line program once: arguments, stdin and files in; output, exit code and files out.
const modules = new Map<string, Promise<WebAssembly.Module>>();

async function load(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url} (${res.status})`);
  return WebAssembly.compile(await res.arrayBuffer());
}

self.onmessage = async ({ data }: MessageEvent<RunRequest & { id: number }>) => {
  const { id, url, args, stdin = "", files = {} } = data;
  try {
    if (!modules.has(url)) modules.set(url, load(url));
    const wasm = await modules.get(url)!;
    postMessage({ id, started: true }); // the time limit covers the program, not the download

    const stdout = new File([]);
    const stderr = new File([]);
    const dir = new Map(Object.entries(files).map(([name, bytes]) => [name, new File(bytes)]));
    const wasi = new WASI(args, [], [
      new OpenFile(new File(new TextEncoder().encode(stdin))),
      new OpenFile(stdout),
      new OpenFile(stderr),
      new PreopenDirectory("/", dir), // Go only resolves files under "/"
    ], { debug: false });
    const begin = performance.now();
    const instance = await WebAssembly.instantiate(wasm, { wasi_snapshot_preview1: wasi.wasiImport });
    const code = wasi.start(instance as Parameters<WASI["start"]>[0]);
    const text = (f: File) => new TextDecoder().decode(f.data);
    postMessage({
      id,
      result: {
        code,
        stdout: text(stdout),
        stderr: text(stderr),
        files: Object.fromEntries(Array.from(dir, ([name, f]) => [name, f.data])),
        ms: performance.now() - begin,
      },
    });
  } catch (e) {
    modules.delete(url);
    postMessage({ id, error: e instanceof Error ? e.message : String(e) });
  }
};
