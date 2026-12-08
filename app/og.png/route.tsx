import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The preview card LinkedIn, Slack and iMessage show when the link is shared.
// Rendered once at build time to out/og.png. It repeats the hero: the name,
// then the opening line with Khant's red-pen correction.
export const dynamic = "force-static";

const ink = "#18202e";
const ink2 = "#4a5466";
const paper = "#fafaf7";
const marker = "#d0241a";

// Satori lays out each span as a box, so the line is split into words to
// let it wrap like running text.
const rest = "worth solving, work out the tech and the money behind the fix, then get a team to build it.".split(" ");

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/${pkg}/files/${file}`));

export async function GET() {
  const [besley600, besley800, archivo, pen] = await Promise.all([
    font("besley", "besley-latin-600-normal.woff"),
    font("besley", "besley-latin-800-normal.woff"),
    font("archivo", "archivo-latin-500-normal.woff"),
    font("nanum-pen-script", "nanum-pen-script-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px 56px",
          background: paper,
          color: ink,
          fontFamily: "Besley",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
            Khant Phyo Wai
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              marginTop: 84,
              maxWidth: 1000,
              fontSize: 46,
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            <span style={{ marginRight: 12 }}>I find the</span>
            <span style={{ display: "flex", position: "relative", marginRight: 12, color: ink2 }}>
              solution
              <span
                style={{
                  position: "absolute",
                  left: -10,
                  right: -10,
                  top: 30,
                  height: 5,
                  borderRadius: 4,
                  background: marker,
                  transform: "rotate(-3deg)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 22,
                  top: -54,
                  fontFamily: "Nanum Pen Script",
                  fontWeight: 400,
                  fontSize: 64,
                  lineHeight: 1,
                  color: marker,
                  transform: "rotate(-4deg)",
                }}
              >
                problem
              </span>
            </span>
            {rest.map((word, i) => (
              <span key={i} style={{ marginRight: 12 }}>
                {word}
              </span>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            fontFamily: "Archivo",
            fontSize: 26,
            whiteSpace: "nowrap",
            color: ink2,
          }}
        >
          <span>Co-founder and CFO, Sonar AI</span>
          <span
            style={{
              fontFamily: "Nanum Pen Script",
              fontSize: 44,
              color: marker,
              transform: "rotate(-2deg)",
            }}
          >
            1st at SKY Innovation Spark 2026
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Besley", data: besley600, weight: 600, style: "normal" },
        { name: "Besley", data: besley800, weight: 800, style: "normal" },
        { name: "Archivo", data: archivo, weight: 500, style: "normal" },
        { name: "Nanum Pen Script", data: pen, weight: 400, style: "normal" },
      ],
    },
  );
}
