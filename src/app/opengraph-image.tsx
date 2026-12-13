import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";
import { skills } from "@/data/skills";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read at module scope so the image is generated once at build time (static).
const avatar = await readFile(join(process.cwd(), "public", site.avatar));
const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "radial-gradient(circle at 25% 50%, #1a2140 0%, #07080b 60%)",
          color: "#eceef3",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 9999, objectFit: "cover", border: "4px solid #7c9cff" }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#7c9cff", marginTop: 8 }}>{site.role}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 36 }}>
            {skills.map((s) => (
              <div
                key={s.id}
                style={{
                  fontSize: 20,
                  padding: "6px 14px",
                  borderRadius: 9999,
                  border: "1px solid #232734",
                  background: "#0e1015",
                  color: "#8b91a1",
                }}
              >
                {s.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
