import { ImageResponse } from "next/og";

export const alt = "Pooja Tumma — Product Engineer to Product Manager";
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
          background: "#09090b",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8b7cff",
          }}
        >
          Product Engineer → Product Manager
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: "#f4f4f2" }}>
            Pooja Tumma
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#9c9ca6", maxWidth: 900 }}>
            Product thinking, technical execution, and AI expertise.
          </div>
        </div>
        <div style={{ display: "flex", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#f4f4f2" }}>58%</div>
            <div style={{ display: "flex", fontSize: 18, color: "#6c6c76" }}>latency cut, StratumAI</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#f4f4f2" }}>100k+</div>
            <div style={{ display: "flex", fontSize: 18, color: "#6c6c76" }}>concurrent users served</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#f4f4f2" }}>6 / 6</div>
            <div style={{ display: "flex", fontSize: 18, color: "#6c6c76" }}>deployments, zero incidents</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
