import { COMPANY } from "@/lib/site";

export function SubHeader() {
  return (
    <header className="subhead">
      <a href="/" aria-label="Calcuu home">
        <img className="logo" src="/logo/calcuu-lockup-dark.svg" alt="Calcuu" width={179} height={39} style={{ height: "auto" }} />
      </a>
      <nav aria-label="Hoofdnavigatie">
        <a href="/#werking">Hoe het werkt</a>
        <a href="/#prijs">Prijs</a>
        <a href="/support">Support</a>
      </nav>
      <a href="/#download" className="btn btn-sm">Download de app</a>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <img src="/logo/calcuu-wordmark-light.svg" alt="Calcuu" width={120} height={26} style={{ width: 120, height: "auto" }} />
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        <span><a href="/privacy">Privacy</a> · <a href="/voorwaarden">Voorwaarden</a> · <a href="/support">Support</a></span>
        <span>© {new Date().getFullYear()} {COMPANY.name}</span>
      </div>
      <p className="wrap foot-legal">
        {COMPANY.name} · {COMPANY.street}, {COMPANY.postalCode} {COMPANY.city} · KvK {COMPANY.kvk} · Btw {COMPANY.btw}
      </p>
    </footer>
  );
}

export function SubPage({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SubHeader />
      <main style={{ flex: 1 }}>{children}</main>
      <SiteFooter />
    </div>
  );
}
