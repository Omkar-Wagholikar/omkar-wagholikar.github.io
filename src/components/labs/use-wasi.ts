"use client";

import { useCallback, useEffect, useRef } from "react";

export type RunRequest = {
  url: string;
  args: string[];
  stdin?: string;
  files?: Record<string, Uint8Array>;
};
export type RunResult = {
  code: number;
  stdout: string;
  stderr: string;
  files: Record<string, Uint8Array>;
  ms: number;
};

const TIME_LIMIT = 3000;

type Pending = { resolve: (r: RunResult) => void; reject: (e: Error) => void; timer?: ReturnType<typeof setTimeout> };

/** Returns run(): executes a WASI program in a worker, and kills it if it runs for too long. */
export function useWasi() {
  const worker = useRef<Worker | null>(null);
  const pending = useRef(new Map<number, Pending>());
  const nextId = useRef(0);

  const stop = useCallback((reason?: string) => {
    worker.current?.terminate();
    worker.current = null;
    pending.current.forEach((p) => {
      clearTimeout(p.timer);
      if (reason) p.reject(new Error(reason)); // no reason: the page is gone, so nobody is waiting
    });
    pending.current.clear();
  }, []);

  useEffect(() => () => stop(), [stop]);

  return useCallback(
    (request: RunRequest) =>
      new Promise<RunResult>((resolve, reject) => {
        if (!worker.current) {
          worker.current = new Worker(new URL("./wasi.worker.ts", import.meta.url));
          worker.current.onmessage = ({ data }) => {
            const p = pending.current.get(data.id);
            if (!p) return;
            if (data.started) {
              p.timer = setTimeout(() => stop("Stopped: it ran for more than 3 seconds."), TIME_LIMIT);
              return;
            }
            clearTimeout(p.timer);
            pending.current.delete(data.id);
            if (data.error) p.reject(new Error(data.error));
            else p.resolve(data.result);
          };
        }
        const id = nextId.current++;
        pending.current.set(id, { resolve, reject });
        worker.current.postMessage({ id, ...request });
      }),
    [stop],
  );
}
