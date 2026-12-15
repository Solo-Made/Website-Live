"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL, COMPANY } from "@/lib/site";

type Ctx = { play: (start?: number) => void; openMenu: () => void };
const HomeCtx = createContext<Ctx>({ play: () => {}, openMenu: () => {} });

const Triangle = ({ w = 14, h = 16, fill = "currentColor", style }: { w?: number; h?: number; fill?: string; style?: React.CSSProperties }) => (
  <svg width={w} height={h} viewBox="0 0 14 16" aria-hidden="true" style={style}>
    <path d="M0 0 14 8 0 16Z" fill={fill} />
  </svg>
);

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export function HomeShell({ children }: { children: React.ReactNode }) {
  const [video, setVideo] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 640);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Verberg de vaste knop onderin zolang een eigen proefknop (prijs, download) in beeld is.
  useEffect(() => {
    const els = ["prijs", "download"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCtaInView(visible.size > 0);
    }, { rootMargin: "0px 0px -15% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const lock = video !== null || menu;
    document.documentElement.style.overflow = lock ? "hidden" : "";
    if (!lock) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setVideo(null); setMenu(false); }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [video, menu]);

  const play = useCallback((start = 0) => { setMenu(false); setVideo(start); }, []);
  const openMenu = useCallback(() => setMenu(true), []);

  const isSmall = typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches;
  const src = isSmall ? "/video/calcuu-9x16.mp4" : "/video/calcuu-16x9.mp4";
  const poster = isSmall ? "/img/video-poster-9x16-720.webp" : "/img/video-poster-16x9-1280.webp";

  return (
    <HomeCtx.Provider value={{ play, openMenu }}>
      <div className={[scrolled && !menu ? "m-on" : "", ctaInView ? "m-cta-hide" : ""].join(" ").trim() || undefined}>
        {children}

        <header className="m-top" aria-hidden={!scrolled}>
          <a href="#top" aria-label="Calcuu, naar boven" tabIndex={scrolled ? 0 : -1}>
            <img src="/logo/calcuu-lockup-dark.svg" alt="Calcuu" width={128} height={28} style={{ width: 128, height: "auto" }} />
          </a>
          <button type="button" className="menu-btn" onClick={openMenu} aria-label="Menu openen" tabIndex={scrolled ? 0 : -1}>
            <MenuIcon />
          </button>
        </header>
        <div className="m-bottom" aria-hidden={!scrolled || ctaInView}>
          <a href="#download" className="btn" tabIndex={scrolled && !ctaInView ? 0 : -1}>Probeer 14 dagen gratis</a>
          <span>Geen creditcard nodig</span>
        </div>
      </div>

      {menu && (
        <div className="m-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <header>
            <img src="/logo/calcuu-lockup-light.svg" alt="Calcuu" width={145} height={32} style={{ width: 145, height: "auto" }} />
            <button type="button" className="menu-btn" onClick={() => setMenu(false)} aria-label="Menu sluiten" autoFocus>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <nav aria-label="Menu">
            {[["#werking", "Hoe het werkt"], ["#functies", "Functies"], ["#reken", "Reken zelf"], ["#prijs", "Prijs"], ["#vragen", "Vragen"]].map(([h, l]) => (
              <a key={h} href={h} onClick={() => setMenu(false)}>{l}</a>
            ))}
          </nav>
          <div className="bottom">
            <a href={APP_STORE_URL} className="btn btn-white">Download in de App Store</a>
            <a href={PLAY_STORE_URL} className="btn btn-white">Download in Google Play</a>
            <p>{COMPANY.email}</p>
          </div>
        </div>
      )}

      {video !== null && (
        <div className="vmodal" role="dialog" aria-modal="true" aria-label="Promotievideo" onClick={(e) => { if (e.target === e.currentTarget) setVideo(null); }}>
          <video
            ref={videoRef}
            src={`${src}#t=${video}`}
            poster={poster}
            controls
            autoPlay
            playsInline
          />
          <button type="button" className="close" onClick={() => setVideo(null)} aria-label="Video sluiten" autoFocus>×</button>
        </div>
      )}
    </HomeCtx.Provider>
  );
}

export function MenuButton() {
  const { openMenu } = useContext(HomeCtx);
  return (
    <button type="button" className="menu-btn only-sm" onClick={openMenu} aria-label="Menu openen">
      <MenuIcon />
    </button>
  );
}

export function PlayHero() {
  const { play } = useContext(HomeCtx);
  return (
    <button type="button" className="btn btn-ghost" onClick={() => play(0)}>
      <Triangle /> Bekijk de video
    </button>
  );
}

export function PlayCard({ children }: { children: React.ReactNode }) {
  const { play } = useContext(HomeCtx);
  return (
    <button type="button" className="video-card" onClick={() => play(0)} aria-label="Speel de promotievideo af">
      {children}
      <span className="play-big"><Triangle w={34} h={38} fill="#5B29DE" style={{ marginLeft: 8 }} /></span>
    </button>
  );
}

export function Chapter({ label, start }: { label: string; start: number }) {
  const { play } = useContext(HomeCtx);
  return (
    <button type="button" className="chap" onClick={() => play(start)}>
      <span><Triangle w={11} h={12} fill="#fff" style={{ marginLeft: 2 }} /></span>
      {label}
    </button>
  );
}
