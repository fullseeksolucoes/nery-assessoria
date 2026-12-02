import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "Nery Assessoria Marketing: gravação, postagens e tráfego pago para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Manrope (a mesma fonte dos títulos do site). O gerador de imagem aceita
// TTF/OTF/WOFF, não WOFF2; o subset "latin" cobre os acentos do português.
const font = (weight: 500 | 800) =>
  readFile(
    path.join(
      process.cwd(),
      `node_modules/@fontsource/manrope/files/manrope-latin-${weight}-normal.woff`,
    ),
  );

export default async function OpengraphImage() {
  const [logo, manrope800, manrope500] = await Promise.all([
    readFile(path.join(process.cwd(), "public/logo/logo-horizontal-white.png")),
    font(800),
    font(500),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#2b1b4d",
          color: "#f6f5fa",
          padding: "72px 80px",
          fontFamily: "Manrope",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={320} height={80} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            Marketing completo, da gravação ao tráfego pago.
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              marginTop: 28,
              color: "#e4dbff",
            }}
          >
            Belo Horizonte e região
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manrope800, weight: 800, style: "normal" },
        { name: "Manrope", data: manrope500, weight: 500, style: "normal" },
      ],
    },
  );
}
