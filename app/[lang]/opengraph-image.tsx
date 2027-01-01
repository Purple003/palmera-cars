import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Palmera Cars — Marrakech · Casablanca · Tanger · Salé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function Image() {
  let photo: string | null = null;
  try {
    const buffer = await readFile(
      join(process.cwd(), "public", "photos", "hero-desktop.jpg"),
    );
    photo = `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    photo = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#081c17",
          color: "#efe7d3",
          fontFamily: "Georgia, 'Times New Roman', serif",
          overflow: "hidden",
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            width={1200}
            height={630}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,28,23,0.96) 0%, rgba(8,28,23,0.72) 42%, rgba(8,28,23,0.15) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(0deg, rgba(8,28,23,0.92) 0%, rgba(8,28,23,0.25) 38%, rgba(8,28,23,0) 60%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            padding: "0 72px 64px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontSize: 24,
              letterSpacing: 7,
              color: "#d4af6a",
            }}
          >
            <span style={{ width: 56, height: 2, background: "#d4af6a" }} />
            MARRAKECH · CASA · TANGER · SALÉ
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 22,
              marginTop: 22,
              fontSize: 104,
              lineHeight: 1,
              letterSpacing: 8,
            }}
          >
            <span>PALMERA</span>
            <span style={{ color: "#d4af6a", fontStyle: "italic" }}>Cars</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 22, color: "#efe7d3", letterSpacing: 5 }}>
            LUXE · CONFORT · PRESTIGE
          </div>
        </div>
      </div>
    ),
    size,
  );
}
