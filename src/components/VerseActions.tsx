"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playVerse, toggleAudio, useVerseAudio } from "@/lib/audio";
import { reportUrl, SITE_NAME, TRANSLATOR } from "@/lib/site";
import { VerseImageDialog } from "./VerseImageDialog";

type Props = { sura: number; aya: number; suraName: string };

const LRM = "\u200e";

const verseUrl = (sura: number, aya: number) => `${window.location.origin}/sura/${sura}/${aya}`;

type Parts = "both" | "ta" | "ar";

const COPY_OPTIONS: [Parts, string][] = [
  ["both", "அரபு + தமிழ்"],
  ["ta", "தமிழ் மட்டும்"],
  ["ar", "அரபு மட்டும்"],
];

function buildText(
  { sura, aya, suraName }: Props,
  verse: Element | null | undefined,
  withUrl = true,
  parts: Parts = "both",
) {
  const arabic = verse?.querySelector("[data-verse-arabic]")?.textContent ?? "";
  const tamil = verse?.querySelector("[data-verse-tamil]")?.textContent;
  const lines: string[] = [];
  if (parts !== "ta" || !tamil) lines.push(arabic, "");
  if (tamil && parts !== "ar") lines.push(tamil + LRM, "");
  lines.push(`திருக்குர்ஆன் ${sura}:${aya} (${suraName})${LRM}`);
  if (tamil && parts !== "ar") lines.push(`மொழிபெயர்ப்பு: ${TRANSLATOR.ta}${LRM}`);
  if (withUrl) lines.push(verseUrl(sura, aya));
  return lines.join("\n");
}

type MenuName = "copy" | "more";

function IconButton({
  label,
  onClick,
  children,
  active,
  menu,
  open,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  menu?: MenuName;
  open?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      data-menu-trigger={menu}
      aria-haspopup={menu ? "menu" : undefined}
      aria-expanded={menu ? open : undefined}
      className={`grid size-11 place-items-center rounded-md transition hover:bg-soft sm:size-9 ${
        active ? "text-accent" : "text-muted hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

const MENU_ITEM = "block w-full whitespace-nowrap px-4 py-2.5 text-left transition hover:bg-soft focus:bg-soft";

function Menu({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const items = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, []);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const all = items();
    const i = all.indexOf(document.activeElement as HTMLElement);
    const to =
      e.key === "ArrowDown" ? (i + 1) % all.length
      : e.key === "ArrowUp" ? (i - 1 + all.length) % all.length
      : e.key === "Home" ? 0
      : e.key === "End" ? all.length - 1
      : -1;
    if (to >= 0) {
      e.preventDefault();
      all[to]?.focus();
    } else if (e.key === "Tab") onClose();
  };
  return (
    <div
      ref={ref}
      role="menu"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="absolute right-0 top-full z-10 mt-1 overflow-hidden rounded-lg border border-line bg-elev py-1 text-sm shadow-lg"
    >
      {children}
    </div>
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for contexts where the async clipboard API is denied.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export function VerseActions(props: Props) {
  const [done, setDone] = useState<"copy" | "link" | "share" | "fail" | null>(null);
  const flash = (k: typeof done) => {
    setDone(k);
    setTimeout(() => setDone(null), 1600);
  };
  const root = useRef<HTMLDivElement>(null);
  const ref = `${props.sura}:${props.aya}`;
  const report = reportUrl(props.sura, props.aya);
  const audio = useVerseAudio(props.sura, props.aya);
  const play = () => (audio ? toggleAudio() : playVerse(props.sura, props.aya, props.suraName));
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const closeImage = useCallback(
    () =>
      setImage((cur) => {
        if (cur) URL.revokeObjectURL(cur.url);
        return null;
      }),
    [],
  );
  const shareImage = async () => {
    try {
      const { renderVerseImage } = await import("@/lib/verseImage");
      const el = root.current?.closest("article");
      const blob = el && (await renderVerseImage(el, `திருக்குர்ஆன் ${ref} (${props.suraName})`));
      if (!blob) return flash("fail");
      const file = new File([blob], `quran-${props.sura}-${props.aya}.png`, { type: "image/png" });
      setImage({ file, url: URL.createObjectURL(file) });
    } catch (e) {
      console.error(e);
      flash("fail");
    }
  };
  const [menu, setMenu] = useState<MenuName | null>(null);
  const toggleMenu = (name: MenuName) => setMenu((m) => (m === name ? null : name));
  const verse = () => root.current?.closest("article");
  const text = (withUrl = true, parts: Parts = "both") => buildText(props, verse(), withUrl, parts);
  const copy = async (parts: Parts = "both") => {
    setMenu(null);
    flash((await writeClipboard(text(true, parts))) ? "copy" : "fail");
  };
  const openCopy = () => (verse()?.querySelector("[data-verse-tamil]") ? toggleMenu("copy") : copy());

  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        root.current?.querySelector<HTMLElement>(`[data-menu-trigger="${menu}"]`)?.focus();
        setMenu(null);
      } else if (!root.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menu]);
  const copyLink = async () => flash((await writeClipboard(verseUrl(props.sura, props.aya))) ? "link" : "fail");
  const share = async () => {
    const url = verseUrl(props.sura, props.aya);
    const data = { title: `${SITE_NAME} ${props.sura}:${props.aya}`, text: text(false), url };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(data);
        flash("share");
      } catch {
        /* user cancelled */
      }
    } else {
      await copy();
    }
  };

  return (
    <div ref={root} className="relative ml-auto flex items-center sm:gap-0.5" role="group" aria-label="வசனச் செயல்கள்">
      {image && <VerseImageDialog file={image.file} url={image.url} title={`${SITE_NAME} ${ref}`} onClose={closeImage} />}
      {menu === "copy" && (
        <Menu label="நகலெடு" onClose={() => setMenu(null)}>
          {COPY_OPTIONS.map(([parts, label]) => (
            <button key={parts} type="button" role="menuitem" onClick={() => copy(parts)} className={MENU_ITEM}>
              {label}
            </button>
          ))}
        </Menu>
      )}
      {menu === "more" && report && (
        <Menu label="மேலும்" onClose={() => setMenu(null)}>
          <a
            href={report}
            target="_blank"
            rel="noreferrer"
            role="menuitem"
            onClick={() => setMenu(null)}
            className={MENU_ITEM}
          >
            பிழையைத் தெரிவி
          </a>
        </Menu>
      )}
      {done === "fail" && (
        <span role="status" className="absolute right-0 top-full z-10 mt-1 whitespace-nowrap rounded-md bg-fg px-2 py-1 text-xs text-bg">
          செயல் நிறைவேறவில்லை
        </span>
      )}
      <IconButton label={audio === "playing" ? "இடைநிறுத்து" : "ஓதலைக் கேள்"} onClick={play} active={audio !== null}>
        {audio === "playing" ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M8 5v14l11-7z" /></svg>
        )}
      </IconButton>
      <IconButton label={done === "share" ? "பகிரப்பட்டது" : "வசனத்தைப் பகிர்"} onClick={share} active={done === "share"}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
      </IconButton>
      <IconButton label="படமாகப் பகிர்" onClick={shareImage} active={image !== null}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-8 8" />
        </svg>
      </IconButton>
      <IconButton label={done === "copy" ? "நகலெடுக்கப்பட்டது" : "வசனத்தை நகலெடு"} onClick={openCopy} active={done === "copy" || menu === "copy"} menu="copy" open={menu === "copy"}>
        {done === "copy" ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" />
          </svg>
        )}
      </IconButton>
      <IconButton label={done === "link" ? "இணைப்பு நகலெடுக்கப்பட்டது" : "இணைப்பை நகலெடு"} onClick={copyLink} active={done === "link"}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.5 1.5" />
          <path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.5-1.5" />
        </svg>
      </IconButton>
      {report && (
        <IconButton label="மேலும்" onClick={() => toggleMenu("more")} active={menu === "more"} menu="more" open={menu === "more"}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" />
          </svg>
        </IconButton>
      )}
    </div>
  );
}
