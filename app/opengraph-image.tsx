import { ImageResponse } from "next/og";
import { profile } from "./data/portfolio";

export const alt = "Nelson Bathan Jr., Senior Flutter Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#0d0d0d",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: 80,
        width: "100%",
      }}
    >
      <div style={{ display: "flex", fontSize: 36 }}>{profile.name}</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 120,
          letterSpacing: -5,
          lineHeight: 1.05,
          maxWidth: 950,
        }}
      >
        <div style={{ display: "flex" }}>{profile.headline[0]}</div>
        <div style={{ color: "#8f8f8f", display: "flex" }}>
          {profile.headline[1]}
        </div>
      </div>
      <div
        style={{
          background: "#ffffff",
          color: "#0d0d0d",
          display: "flex",
          fontSize: 32,
          padding: "16px 24px",
          alignSelf: "flex-start",
        }}
      >
        Senior Flutter engineer, 1M+ downloads shipped
      </div>
    </div>,
    size,
  );
}
