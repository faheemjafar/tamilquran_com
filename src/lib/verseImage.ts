import { TRANSLATOR } from "@/lib/site";

const W = 1080;
const PAD = 90;
const AR = { size: 58, line: 112 };
const TA = { size: 38, line: 62 };

function wrap(ctx: CanvasRenderingContext2D, text: string, font: string) {
  ctx.font = font;
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/[ \n\t]+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > W - PAD * 2) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export async function renderVerseImage(verse: Element, caption: string): Promise<Blob | null> {
  const arEl = verse.querySelector("[data-arabic-line]");
  const taEl = verse.querySelector("[data-verse-tamil]");
  const ctx = document.createElement("canvas").getContext("2d");
  if (!arEl || !ctx) return null;

  const arabic = arEl.textContent ?? "";
  const tamil = taEl?.textContent ?? "";
  const arFont = `${AR.size}px ${getComputedStyle(arEl).fontFamily}`;
  const taFont = `500 ${TA.size}px ${getComputedStyle(taEl ?? document.body).fontFamily}`;
  const uiFont = getComputedStyle(document.body).fontFamily;
  await Promise.allSettled([document.fonts.load(arFont, arabic), document.fonts.load(taFont, tamil || "அ")]);

  const arLines = wrap(ctx, arabic, arFont);
  const taLines = tamil ? wrap(ctx, tamil, taFont) : [];
  const gap = taLines.length ? 50 : 0;
  const credit = taLines.length ? 44 : 0;
  const footer = 150 + credit;
  const height = PAD + arLines.length * AR.line + gap + taLines.length * TA.line + footer + PAD;

  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();
  ctx.canvas.width = W;
  ctx.canvas.height = height;
  ctx.fillStyle = color("--bg");
  ctx.fillRect(0, 0, W, height);
  ctx.fillStyle = color("--accent");
  ctx.fillRect(0, 0, W, 14);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let y = PAD;
  ctx.direction = "rtl";
  ctx.font = arFont;
  ctx.fillStyle = color("--arabic-fg");
  for (const line of arLines) {
    ctx.fillText(line, W / 2, y + AR.line / 2);
    y += AR.line;
  }
  y += gap;
  ctx.direction = "ltr";
  ctx.font = taFont;
  const glossEl = taEl?.querySelector(".gloss");
  const glossColor = glossEl ? getComputedStyle(glossEl).color : color("--fg-muted");
  ctx.textAlign = "left";
  let gloss = false;
  for (const line of taLines) {
    const runs: { text: string; gloss: boolean }[] = [];
    for (const part of line.split(/([()])/).filter(Boolean)) {
      if (part === "(") gloss = true;
      const last = runs.at(-1);
      if (last?.gloss === gloss) last.text += part;
      else runs.push({ text: part, gloss });
      if (part === ")") gloss = false;
    }
    let x = (W - runs.reduce((sum, run) => sum + ctx.measureText(run.text).width, 0)) / 2;
    for (const run of runs) {
      ctx.fillStyle = run.gloss ? glossColor : color("--verse-fg");
      ctx.fillText(run.text, x, y + TA.line / 2);
      x += ctx.measureText(run.text).width;
    }
    y += TA.line;
  }
  ctx.textAlign = "center";

  ctx.fillStyle = color("--line");
  ctx.fillRect(W / 2 - 60, y + 44, 120, 2);
  ctx.font = `600 32px ${uiFont}`;
  ctx.fillStyle = color("--accent");
  ctx.fillText(caption, W / 2, y + 92);
  ctx.font = `26px ${uiFont}`;
  ctx.fillStyle = color("--fg-muted");
  if (credit) ctx.fillText(`மொழிபெயர்ப்பு: ${TRANSLATOR.ta}`, W / 2, y + 138);
  ctx.fillText(window.location.host, W / 2, y + 138 + credit);

  return new Promise((resolve) => ctx.canvas.toBlob(resolve, "image/png"));
}
