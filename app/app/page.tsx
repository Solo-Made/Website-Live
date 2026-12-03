import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import Redirect from "./Redirect";

// De QR-code wijst hierheen. iPhone en Android worden al op de server
// doorgestuurd (next.config.ts); deze pagina zien alleen desktops en
// telefoons waarvan de browser zich niet bekendmaakt.
export const metadata: Metadata = {
  title: "Calcuu downloaden",
  description: "Download de Calcuu-app voor schilders in de App Store of Google Play. 14 dagen gratis, geen creditcard nodig.",
  alternates: { canonical: "/app" },
};

export default function AppPage() {
  return (
    <SubPage>
      <Redirect />
      <section className="wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(88px, 10vw, 160px)", textAlign: "center" }}>
        <img src="/img/app-icoon-208.png" width={104} height={104} alt="Calcuu app-icoon" style={{ margin: "0 auto 32px", borderRadius: 23 }} />
        <h1 className="big" style={{ fontSize: "clamp(48px, 7vw, 96px)" }}>Calcuu<br /><span className="acc">downloaden.</span></h1>
        <p className="lead" style={{ margin: "28px auto 0", maxWidth: 480 }}>Kies je telefoon. 14 dagen gratis, geen creditcard nodig.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 40 }}>
          <a href={APP_STORE_URL} className="btn">Download in de App Store</a>
          <a href={PLAY_STORE_URL} className="btn">Download in Google Play</a>
        </div>
      </section>
    </SubPage>
  );
}
