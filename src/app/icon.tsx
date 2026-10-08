import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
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
          borderRadius: 14,
          color: "#fff",
          fontFamily: "AlQalam",
          fontSize: 48,
          lineHeight: 1,
        }}
      >
        ق
      </div>
    ),
    { ...size, fonts: [{ name: "AlQalam", data: font, style: "normal" }] },
  );
}
