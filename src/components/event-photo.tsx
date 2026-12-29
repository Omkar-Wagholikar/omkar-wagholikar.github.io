"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useTranslation } from "@/components/language";

export function EventPhoto({ photos, title }: { photos: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const t = useTranslation();
  const full = (i: number) => photos[i].replace("-thumb.webp", ".webp");
  const move = (step: number) => setIndex(i => i === null ? null : (i + step + photos.length) % photos.length);

  return (
    <>
      <a
        className="photo-stack"
        ref={trigger}
        href={full(0)}
        aria-label={`${t("View photo")} · ${title} (${photos.length})`}
        aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setIndex(0);
          dialog.current.showModal();
        }}
      >
        {photos.slice(0, 3).map(src => (
          <Image key={src} src={src} alt="" width={88} height={60} loading="lazy" decoding="async" fetchPriority="low" />
        ))}
        {photos.length > 1 && <span aria-hidden>{photos.length}</span>}
      </a>
      <dialog
        className="photo-viewer"
        ref={dialog}
        aria-label={title}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setIndex(null);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div>
          <header>
            <span>{title}</span>
            <button type="button" aria-label={t("Close photo")} onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </header>
          {index !== null && (
            <Image key={index} src={full(index)} alt={title} width={960} height={540} loading="eager" />
          )}
          {photos.length > 1 && (
            <div className="photo-controls" dir="ltr">
              <button type="button" aria-label={t("Previous photo")} onClick={() => move(-1)}>
                <ChevronLeft size={20} aria-hidden />
              </button>
              <span aria-live="polite">{(index ?? 0) + 1} / {photos.length}</span>
              <button type="button" aria-label={t("Next photo")} onClick={() => move(1)}>
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
