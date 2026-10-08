import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const font = await readFile(join(process.cwd(), "src/fonts/AlQalam.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f6b4f",
          color: "#fff",
          fontFamily: "AlQalam",
          fontSize: 136,
          lineHeight: 1,
        }}
      >
        ق
      </div>
    ),
    { ...size, fonts: [{ name: "AlQalam", data: font, style: "normal" }] },
  );
}
