import { ImageResponse } from "next/og";

export const alt = "Pooja Tumma, Product Manager. I built QuillStudio as its only engineer. Now I'm its Product Manager.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f1e8",
          padding: "72px 80px",
          color: "#17181c",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#5d5950" }}>
          <div style={{ display: "flex" }}>POOJA TUMMA</div>
          <div style={{ display: "flex", color: "#b23a1c" }}>PRODUCT MANAGER</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", fontSize: 66, lineHeight: 1.08, maxWidth: 1000 }}>I built QuillStudio as its only engineer.</div>
          <div style={{ display: "flex", fontSize: 66, lineHeight: 1.08, color: "#b23a1c" }}>Now I&apos;m its Product Manager.</div>
        </div>
        <div style={{ display: "flex", gap: 64, borderTop: "2px solid #17181c", paddingTop: 24 }}>
          {[
            ["10", "clients live"],
            ["4", "person team"],
            ["1,000+", "documents a month"],
          ].map(([v, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 48 }}>{v}</div>
              <div style={{ display: "flex", fontSize: 20, color: "#5d5950" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
