import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "../lib/content";
import { useLocale } from "../context/LocaleContext";

const navItems = [
  ["#servicos", "nav.services"],
  ["#depoimentos", "nav.reviews"],
  ["#metodo", "nav.about"],
  ["#equipe", "nav.team"],
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Ariel Gioranelli Surf School">
      <span className="brand-mark" aria-hidden="true"><img src="/assets/images/logo-escola.png" alt="" width="256" height="256" /></span>
      <span className="brand-copy"><strong>Ariel Gioranelli</strong><small>Surf School · Barra</small></span>
    </a>
  );
}

export function Header() {
  const { dictionary, language, setLanguage, t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onResize = () => window.innerWidth > 1120 && setMenuOpen(false);
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
      <div className="header-inner shell">
        <Brand />
        <nav className="desktop-nav" aria-label={t("accessibility.mainNav")}>
          {navItems.map(([href, key]) => <a href={href} key={href}>{t(key)}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switcher" role="group" aria-label={t("accessibility.language")}>
            {[["pt", "Português"], ["en", "English"], ["es", "Español"]].map(([code, label]) => (
              <button className={`language-button${language === code ? " is-active" : ""}`} type="button" key={code} data-language={code} onClick={() => setLanguage(code)} aria-pressed={language === code} aria-label={label}>
                <img src={`/assets/images/flag-${code}.png`} alt="" width="24" height="16" aria-hidden="true" /><span className="sr-only">{label}</span>
              </button>
            ))}
          </div>
          <a className="button button--neon header-cta" href={buildWhatsAppUrl(dictionary.whatsapp.default)} target="_blank" rel="noopener noreferrer"><span>{t("nav.headerCta")}</span></a>
          <button className="menu-toggle" type="button" aria-controls="mobile-menu" aria-expanded={menuOpen} aria-label={t(menuOpen ? "accessibility.closeMenu" : "accessibility.openMenu")} onClick={() => setMenuOpen((open) => !open)}>
            <svg className="menu-icon menu-icon--open" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14" /></svg>
            <svg className="menu-icon menu-icon--close" aria-hidden="true" viewBox="0 0 24 24"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11" /></svg>
          </button>
        </div>
      </div>
      <nav className="mobile-nav" id="mobile-menu" aria-label={t("accessibility.mobileNav")} hidden={!menuOpen}>
        {[...navItems, ["#galeria", "nav.gallery"]].map(([href, key]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{t(key)}</a>)}
      </nav>
    </header>
  );
}
