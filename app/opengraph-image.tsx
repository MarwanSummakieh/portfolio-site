import { ImageResponse } from "next/og";

export const alt = "Marwan Summakieh, full-stack and systems engineer in Copenhagen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown when the site is shared on LinkedIn, Slack, iMessage and similar.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0a0a0c",
          backgroundImage:
            "radial-gradient(circle at 12% 10%, rgba(109, 92, 255, 0.38), transparent 46%), radial-gradient(circle at 92% 88%, rgba(80, 227, 128, 0.26), transparent 44%)",
          color: "#f1efe8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#50e380" }}>
          Full-stack &amp; systems engineer
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>
            Marwan Summakieh
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, lineHeight: 1.35, color: "#b9b7b0", maxWidth: 980 }}>
            I build whole systems: a Linux console OS, a finished RTS, a realtime multiplayer editor.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8a8983" }}>
          <div style={{ display: "flex" }}>Copenhagen · MSc Human-Centered AI at DTU</div>
          <div style={{ display: "flex", color: "#50e380" }}>marwansummakieh.me</div>
        </div>
      </div>
    ),
    size,
  );
}
