"use client";

import { MAVIS_API } from "@/data/labs";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Chip, FIELD, Label } from "./ui";

const MAX_PIXELS = 1_500_000; // the service rejects anything larger with a 413
const MAX_BYTES = 4_400_000; // the host refuses bodies over 4.5 MB
/** Optional build-time token. If unset, the visitor pastes one. */
const BAKED_TOKEN = process.env.NEXT_PUBLIC_MAVIS_TOKEN ?? "";

type Mode = "embed" | "extract";
type Dims = { w: number; h: number };

/** Scale an image down so it fits the service's pixel limit. Only used when embedding. */
async function fitToLimit(file: File, d: Dims): Promise<File> {
  if (d.w * d.h <= MAX_PIXELS) return file;
  const scale = Math.sqrt(MAX_PIXELS / (d.w * d.h)) * 0.98;
  const bmp = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(d.w * scale);
  canvas.height = Math.floor(d.h * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
  if (!blob) throw new Error("Could not shrink the image.");
  return new File([blob], "image.png", { type: "image/png" });
}

async function describeError(res: Response): Promise<string> {
  let detail = "";
  try {
    const j = await res.json();
    detail = typeof j.detail === "string" ? j.detail : "";
  } catch {}
  if (res.status === 401) return "The service rejected the access token.";
  if (res.status === 413) return "The image is too large for the service (limit 1.5 megapixels).";
  if (res.status === 404 && detail) return "No watermark found in this image.";
  if (detail.includes("exceeds capacity")) return "That text is too long for an image this size. Use a shorter text or a larger image.";
  return detail || `The service answered with an error (${res.status}).`;
}

export function MavisDemo() {
  const [mode, setMode] = useState<Mode>("embed");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dims, setDims] = useState<Dims | null>(null);
  const [payload, setPayload] = useState("");
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [extracted, setExtracted] = useState<{ payload: string; status: string } | null>(null);
  const urls = useRef<string[]>([]);
  const job = useRef(0); // goes up on every change, so a late reply for an older image or mode is dropped

  const track = (u: string) => (urls.current.push(u), u);
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);
  // Wake the service (it sleeps when idle). A no-cors GET needs no permission and ignores the reply.
  useEffect(() => {
    fetch(`${MAVIS_API}/health`, { mode: "no-cors" }).catch(() => {});
  }, []);

  const reset = () => {
    job.current++;
    setBusy(false);
    setError(null);
    setNote(null);
    setResultUrl(null);
    setExtracted(null);
  };

  const onFile = (f: File | null) => {
    reset();
    setFile(f);
    setDims(null);
    setPreview(null);
    if (!f) return;
    const id = job.current;
    const url = track(URL.createObjectURL(f));
    setPreview(url);
    const img = new Image();
    img.onload = () => id === job.current && setDims({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => id === job.current && setError("That file doesn't look like an image.");
    img.src = url;
  };

  const run = async () => {
    if (!file || !dims) return;
    reset();
    const id = job.current;
    const key = BAKED_TOKEN || token.trim();
    if (!key) return setError("Enter the access token first.");
    if (mode === "embed" && !payload) return setError("Type the text to hide in the image.");
    if (mode === "embed" && /[^\u0000-\u00ff]/.test(payload))
      return setError("The watermark can only hold Latin letters, digits and punctuation, so no emoji or other scripts.");
    if (mode === "extract" && dims.w * dims.h > MAX_PIXELS)
      return setError("This image is over 1.5 megapixels, so the service won't read it. Shrinking a marked image would destroy the watermark.");
    setBusy(true);
    try {
      let upload = file;
      if (mode === "embed" && dims.w * dims.h > MAX_PIXELS) {
        upload = await fitToLimit(file, dims);
        if (id !== job.current) return;
        setNote("The image was over 1.5 megapixels, so it was shrunk before embedding.");
      }
      if (upload.size > MAX_BYTES) return setError("This image is too large to send (limit 4.4 MB). Try a smaller one.");
      const body = new FormData();
      body.set("method", "qr");
      body.set("image", upload);
      if (mode === "embed") body.set("payload", payload);
      const res = await fetch(`${MAVIS_API}/${mode}`, { method: "POST", body, headers: { "X-Processing-Token": key } });
      const failure = res.ok ? null : await describeError(res);
      const reply = failure ? null : mode === "embed" ? await res.blob() : await res.json();
      if (id !== job.current) return;
      if (failure) setError(failure);
      else if (mode === "embed") setResultUrl(track(URL.createObjectURL(reply)));
      else setExtracted(reply);
    } catch (e) {
      if (id !== job.current) return;
      setError(
        e instanceof TypeError
          ? "The browser couldn't reach the service. It may still be waking up (try again in a few seconds), or it doesn't allow requests from this site."
          : e instanceof Error
            ? e.message
            : "Something went wrong.",
      );
    } finally {
      if (id === job.current) setBusy(false);
    }
  };

  const tooBig = !!dims && dims.w * dims.h > MAX_PIXELS;

  return (
    <div className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Chip active={mode === "embed"} onClick={() => (setMode("embed"), reset())}>
          Embed
        </Chip>
        <Chip active={mode === "extract"} onClick={() => (setMode("extract"), reset())}>
          Extract
        </Chip>
        <span className="ml-1 text-xs text-muted-foreground">
          {mode === "embed" ? "Hide a short text in an image and download it." : "Read the text back out of a marked image."}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label aside={dims ? `${dims.w} × ${dims.h}` : undefined}>Image</Label>
            <label
              className={cn(
                "flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed bg-background/60 p-3 text-center text-sm text-muted-foreground transition-colors hover:border-[hsl(var(--brand)/0.6)]",
                preview && "p-0",
              )}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Selected" className="max-h-64 w-full object-contain" />
              ) : (
                <>
                  <span className="font-medium text-foreground">Choose an image</span>
                  <span>PNG or JPEG, up to 1.5 megapixels</span>
                </>
              )}
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
            </label>
            {tooBig && mode === "embed" && <p className="mt-2 text-xs text-muted-foreground">Over 1.5 megapixels: it will be shrunk before embedding.</p>}
          </div>

          {mode === "embed" && (
            <div>
              <Label aside={`${payload.length} chars`}>Text to hide</Label>
              <input className={FIELD} value={payload} onChange={(e) => setPayload(e.target.value)} placeholder="hello" maxLength={100} />
            </div>
          )}

          {!BAKED_TOKEN && (
            <div>
              <Label>Access token</Label>
              <input
                className={FIELD}
                type="password"
                autoComplete="off"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="X-Processing-Token"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">The service needs it. It is sent only to the service and never stored.</p>
            </div>
          )}

          <button
            type="button"
            onClick={run}
            disabled={!file || !dims || busy}
            className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-md disabled:pointer-events-none disabled:opacity-50"
          >
            {busy ? "Working…" : mode === "embed" ? "Embed" : "Extract"}
          </button>
        </div>

        <div aria-live="polite">
          <Label>Result</Label>
          <div className="min-h-40 rounded-lg border bg-background/60 p-3 text-sm">
            {error && <p className="text-pretty text-destructive">{error}</p>}
            {note && !error && <p className="mb-2 text-xs text-muted-foreground">{note}</p>}
            {resultUrl && (
              <div className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resultUrl} alt="Watermarked result" className="max-h-64 w-full rounded-md border object-contain" />
                <a href={resultUrl} download="mavis-marked.png" className="inline-flex items-center gap-2 rounded-md border bg-background px-3 py-1.5 text-xs font-medium hover:border-[hsl(var(--brand)/0.5)]">
                  Download PNG
                </a>
                <p className="text-xs text-muted-foreground">Keep it as a PNG. Re-saving as JPEG or resizing can destroy the watermark.</p>
              </div>
            )}
            {extracted && (
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Payload</p>
                <pre className="overflow-x-auto rounded-md border bg-card !px-3 text-[13px]">{extracted.payload}</pre>
                <details className="text-xs text-muted-foreground">
                  <summary className="cursor-pointer">What the service reported</summary>
                  <p className="mt-1 whitespace-pre-line">{extracted.status}</p>
                </details>
              </div>
            )}
            {!error && !resultUrl && !extracted && <p className="text-muted-foreground">{busy ? "Sending the image to the service…" : "The result shows up here."}</p>}
          </div>
        </div>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">Your image is sent to a server to be processed. The service has no database, but don&apos;t upload anything private.</p>
    </div>
  );
}
