"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE = "button, a[href]";

const BTN = "rounded-full px-4 py-2 text-sm font-medium transition hover:opacity-90";

type Props = { file: File; url: string; title: string; onClose: () => void };

export function VerseImageDialog({ file, url, title, onClose }: Props) {
  const [failed, setFailed] = useState(false);
  const canShare = typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });

  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => opener?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const items = Array.from(panel.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
      const i = items.indexOf(document.activeElement as HTMLElement);
      const to = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[to]?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const share = async () => {
    try {
      await navigator.share({ files: [file], title });
      onClose();
    } catch (e) {
      if ((e as Error).name !== "AbortError") setFailed(true);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal
      aria-label="வசனப் படம்"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        ref={panel}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full w-full max-w-md flex-col gap-3 rounded-2xl border border-line bg-elev p-3 shadow-xl"
      >
        <div className="min-h-0 overflow-y-auto rounded-lg border border-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={title} className="block w-full" />
        </div>
        {failed && (
          <p role="status" className="text-center text-xs text-muted">
            பகிர முடியவில்லை. படத்தைப் பதிவிறக்குங்கள், அல்லது படத்தை அழுத்திப் பிடித்துச் சேமியுங்கள்.
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {canShare && (
            <button type="button" onClick={share} className={`${BTN} bg-accent text-accent-fg`}>
              பகிர்
            </button>
          )}
          <a href={url} download={file.name} className={`${BTN} border border-line bg-elev`}>
            பதிவிறக்கு
          </a>
          <button type="button" onClick={onClose} className={`${BTN} text-muted`}>
            மூடு
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
