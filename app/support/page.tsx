import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import ContactForm from "@/components/ContactForm";
import { SUPPORT_FAQS } from "@/lib/site";
import "./support.css";

export const metadata: Metadata = {
  title: "Support en contact",
  description: "Hulp nodig met de Calcuu-app? Stel je vraag via het formulier, we mailen je terug of bellen je op een werkdag. Met antwoorden op veelgestelde vragen.",
  alternates: { canonical: "/support" },
};

export default function Support() {
  return (
    <SubPage>
      <section className="wrap page-hero">
        <p className="lbl">Support</p>
        <h1 className="big">Hulp<br /><span className="acc">nodig?</span></h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 560 }}>Stel je vraag hieronder. We mailen je terug, of bellen je op een werkdag als je dat liever hebt.</p>
        <div style={{ marginTop: 56, maxWidth: 720 }}>
          <ContactForm />
        </div>
        <p style={{ margin: "20px 0 0", fontSize: 15, color: "var(--sub)" }}>
          Liever zelf mailen? <a className="lnk" href="mailto:support@calcuu.com">support@calcuu.com</a>
        </p>
      </section>
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 120 }}>
        <h2 className="big support-faq-h">Veelgestelde vragen<br />over de app</h2>
        <div style={{ marginTop: 40, maxWidth: 900, borderTop: "1px solid #E2E2EA" }}>
          {SUPPORT_FAQS.map((f) => (
            <details className="qa qa-sm" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}{f.link && <> <a className="lnk" href={f.link.href}>{f.link.label}</a>{f.link.after}</>}</p>
            </details>
          ))}
        </div>
      </section>
    </SubPage>
  );
}
