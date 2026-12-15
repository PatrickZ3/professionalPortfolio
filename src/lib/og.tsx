import { ImageResponse } from "next/og";
import { site } from "@/content/profile";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Open Graph image: a lilac frame with a white "page" card holding the
 * page's title, in the same browser-window style as the site.
 */
export function ogImage({ eyebrow, title, path }: { eyebrow?: string; title: string; path: string }) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#D8DBF4", padding: 28 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            background: "#FCFCFB",
            borderRadius: 24,
            padding: "56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#F26B5E" }} />
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#F4BE4F" }} />
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#5CC66A" }} />
            <div
              style={{
                display: "flex",
                marginLeft: 20,
                padding: "8px 18px",
                borderRadius: 12,
                background: "#EEF0FA",
                color: "#4A4F75",
                fontSize: 24,
              }}
            >
              {site.host + path}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: 16 }}>
            {eyebrow && <div style={{ fontSize: 30, color: "#5B6272" }}>{eyebrow}</div>}
            <div style={{ fontSize: 84, fontWeight: 700, color: "#191C24", letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              {title}
            </div>
            <div style={{ fontSize: 30, color: "#2C3140" }}>Patrick Lay · Toronto</div>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
