import { ImageResponse } from "next/og";

export const alt =
  "À l'eau gaz · Chauffage, Pompe à chaleur & Climatisation · Val-de-Marne";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social-share image (FB, LinkedIn, WhatsApp, X). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a2426 0%, #153b3e 100%)",
          padding: "76px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#fb8628",
              fontSize: 27,
              letterSpacing: 6,
              fontWeight: 600,
            }}
          >
            CHAUFFAGE · PAC · CLIMATISATION · PLOMBERIE
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 88,
              fontWeight: 700,
              color: "#f2f8f7",
            }}
          >
            <div style={{ display: "flex" }}>À l&apos;eau</div>
            <div style={{ display: "flex", color: "#ffa45c", marginLeft: 24 }}>
              gaz
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 36,
              color: "rgba(242,248,247,0.72)",
            }}
          >
            Confort thermique · Val-de-Marne · Certifié RGE &amp; PG
          </div>
        </div>

        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              background: "#248489",
              color: "#ffffff",
              padding: "16px 30px",
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            Devis gratuit · Réactif 7j/7
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
