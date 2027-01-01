import { ImageResponse } from "next/og";

export const alt =
  "Fadhil Basheer — ZYRO.DEV | Creative Developer & Full-Stack Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(75, 141, 255, 0.24), transparent 46%), radial-gradient(circle at 18% 82%, rgba(138, 92, 255, 0.18), transparent 48%)",
          color: "#F5F5F5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #4B8DFF 0%, #8A5CFF 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            Z
          </div>
          <span
            style={{
              fontSize: "22px",
              letterSpacing: "0.24em",
              color: "#D8D8E0",
              textTransform: "uppercase",
            }}
          >
            ZYRO.DEV
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "20px",
              letterSpacing: "0.26em",
              color: "#4B8DFF",
              textTransform: "uppercase",
            }}
          >
            FADHIL BASHEER
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
            }}
          >
            <span>CREATING DIGITAL</span>
            <span style={{ color: "#4B8DFF" }}>EXPERIENCES.</span>
          </div>
          <span
            style={{
              fontSize: "26px",
              color: "#92929B",
              marginTop: "8px",
            }}
          >
            Creative Developer · Full-Stack Engineer · SaaS Builder
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#92929B",
          }}
        >
          <span>zyro-dev-5kyk.vercel.app</span>
          <span style={{ color: "#F5F5F5" }}>github.com/fadhilbasheer0-afk</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
