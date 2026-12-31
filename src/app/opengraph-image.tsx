import { ImageResponse } from "next/og";

export const alt = "The Midnight Experience 2027 — A Private New Year Invitation";
export const size = {
  width: 1200,
  height: 630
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at 50% 42%, #1E190F 0%, #0A090C 52%, #07070A 100%)",
          color: "#F8F5F0",
          position: "relative",
          fontFamily: "Georgia, serif"
        }}
      >
        {/* Outer double hairline gold frame */}
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "1px solid rgba(212, 175, 55, 0.38)",
            display: "flex"
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 38,
            border: "1px solid rgba(245, 208, 97, 0.14)",
            display: "flex"
          }}
        />

        <div
          style={{
            fontSize: 18,
            letterSpacing: 8,
            color: "#D4AF37",
            textTransform: "uppercase",
            marginBottom: 18,
            fontFamily: "sans-serif"
          }}
        >
          THE MIDNIGHT EXPERIENCE
        </div>

        <div
          style={{
            fontSize: 168,
            lineHeight: 0.95,
            letterSpacing: 6,
            color: "#F5D061",
            fontWeight: 500
          }}
        >
          2027
        </div>

        <div
          style={{
            width: 240,
            height: 1,
            background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
            marginTop: 26,
            marginBottom: 24,
            display: "flex"
          }}
        />

        <div
          style={{
            fontSize: 30,
            color: "#F8F5F0",
            letterSpacing: 2,
            fontStyle: "italic"
          }}
        >
          A Private New Year Invitation
        </div>

        <div
          style={{
            fontSize: 16,
            color: "#B4A892",
            letterSpacing: 4,
            marginTop: 22,
            textTransform: "uppercase",
            fontFamily: "sans-serif"
          }}
        >
          Tap the royal seal to open
        </div>
      </div>
    ),
    { ...size }
  );
}
