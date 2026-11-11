import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME_EN, SITE_URL, TRANSLATOR } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

const font = readFile(join(process.cwd(), "src/fonts/AlQalam.ttf"));

function Line({ text, style }: { text: string; style: React.CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: "0.28em", ...style }}>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w}</span>
      ))}
    </div>
  );
}

export async function ogCard(heading?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf7f0",
          color: "#1f2a24",
          borderBottom: "16px solid #0f6b4f",
        }}
      >
        <div
          style={{
            width: 168,
            height: 168,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0f6b4f",
            borderRadius: 36,
            color: "#fff",
            fontFamily: "AlQalam",
            fontSize: 124,
            lineHeight: 1,
          }}
        >
          ق
        </div>
        <Line text={heading ?? SITE_NAME_EN} style={{ marginTop: 40, fontSize: heading ? 104 : 84 }} />
        <Line
          text={heading ? `${SITE_NAME_EN} · ${TRANSLATOR.en}` : `Translation by ${TRANSLATOR.en}`}
          style={{ marginTop: 12, fontSize: 36, color: "#5f6b64" }}
        />
        <div style={{ marginTop: 28, fontSize: 30, color: "#b8892b" }}>{new URL(SITE_URL).host}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "AlQalam", data: await font, style: "normal" }] },
  );
}
