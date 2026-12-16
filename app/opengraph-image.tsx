import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Marwan Summakieh, game developer in Copenhagen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown when the site is shared on LinkedIn, Slack, iMessage and similar.
export default async function OpengraphImage() {
  const tag = await readFile(join(process.cwd(), "public/brand/marwan-mark.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 64px",
          backgroundColor: "#17132d",
          color: "#f7f2ff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${tag}`} width={740} height={245} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1040 }}>
            I make games, and I&apos;m building the console to play them on.
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "#fbe3a1" }}>Marwan Summakieh, game developer in Copenhagen</div>
        </div>
      </div>
    ),
    size,
  );
}
