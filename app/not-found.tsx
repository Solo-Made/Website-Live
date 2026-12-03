import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SubPage>
      <section className="wrap" style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(88px, 10vw, 160px)" }}>
        <p className="lbl">Fout 404</p>
        <h1 className="big" style={{ marginTop: 24, fontSize: "clamp(48px, 8.5vw, 128px)" }}>Deze pagina<br /><span className="acc">bestaat niet.</span></h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 520 }}>De link klopt niet meer, of er zit een typfout in. Ga terug naar de homepage of neem contact op.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
          <a href="/" className="btn" style={{ minHeight: 56 }}>Naar de homepage</a>
          <a href="/support" className="btn btn-line" style={{ minHeight: 56 }}>Naar support</a>
        </div>
      </section>
    </SubPage>
  );
}
