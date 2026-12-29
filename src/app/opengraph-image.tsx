import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#F6F3EC",
        color: "#141412",
        padding: "56px 64px",
        border: "12px solid #141412",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "2px solid rgba(20,20,18,0.18)",
          paddingBottom: "22px",
          fontSize: 20,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: "#DDF247",
              border: "2px solid #141412",
            }}
          />
          {siteConfig.domain}
        </span>
        <span style={{ color: "#52504A" }}>{siteConfig.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <span
          style={{
            display: "flex",
            alignSelf: "flex-start",
            backgroundColor: "#DDF247",
            border: "2px solid #141412",
            padding: "6px 14px",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {siteConfig.role}
        </span>
        <div
          style={{
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.38,
            color: "#52504A",
            maxWidth: 860,
          }}
        >
          {siteConfig.positioning}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid rgba(20,20,18,0.18)",
          paddingTop: "18px",
          fontSize: 18,
          color: "#52504A",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        <span>Selected Work · Experience · Technical Arsenal</span>
        <span>01 — 07</span>
      </div>
    </div>,
    { ...size },
  );
}
