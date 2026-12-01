import { ImageResponse } from "next/og";
import { brandByline } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/**
 * Cartão OG nas cores do deusudo.com: fundo navy, azul da marca, prompt de terminal.
 * Usa a fonte padrão do next/og para não depender de arquivo de fonte no build.
 */
export function renderOg({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1B4D",
          padding: "64px 80px",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#AFC4FF", fontFamily: "monospace" }}>{kicker}</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 48 ? 60 : 72,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#CBD6F2", maxWidth: 980 }}>
              {subtitle.length > 150 ? `${subtitle.slice(0, 147)}…` : subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ display: "flex", fontWeight: 700 }}>
            {brandByline}
            <span style={{ color: "#5B86FF" }}>.</span>
          </div>
          <div style={{ display: "flex", height: 10, width: 160, background: "#2457F5", borderRadius: 999 }} />
        </div>
      </div>
    ),
    ogSize,
  );
}
