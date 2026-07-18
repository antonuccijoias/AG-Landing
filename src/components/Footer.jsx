import { useLocale } from "../context/LocaleContext";
import { buildWhatsAppUrl } from "../lib/content";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

function FooterBrand() {
  return <a className="brand" href="#top" aria-label="Ariel Gioranelli Surf School"><span className="brand-mark" aria-hidden="true"><img src="/assets/images/logo-escola.png" alt="" width="256" height="256" loading="lazy" decoding="async" /></span><span className="brand-copy"><strong>Ariel Gioranelli</strong><small>Surf School · Barra</small></span></a>;
}

export function Footer() {
  const { dictionary, t } = useLocale();
  return (
    <footer className="site-footer" id="footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><FooterBrand /><p>{t("footer.tagline")}</p><span className="footer-location">Barra da Tijuca · Rio de Janeiro</span></div>
        <div className="footer-column footer-explore"><p className="footer-label">{t("footer.explore")}</p><nav className="footer-nav" aria-label={t("accessibility.footerNav")}>
          <a href="#servicos">{t("nav.services")}</a><a href="#depoimentos">{t("nav.reviews")}</a><a href="#metodo">{t("nav.about")}</a><a href="#equipe">{t("nav.team")}</a><a href="#galeria">{t("nav.gallery")}</a>
        </nav></div>
        <div className="footer-column footer-connect">
          <div className="footer-social-heading"><p className="footer-label">{t("footer.connect")}</p><span>@ariel_gioranelli</span></div>
          <div className="footer-social">
            <a className="footer-social-link footer-social-link--instagram" href="https://www.instagram.com/ariel_gioranelli/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Ariel Gioranelli"><InstagramIcon /><span>Instagram</span></a>
            <a className="footer-social-link footer-social-link--youtube" href="https://www.youtube.com/@ariel_gioranelli" target="_blank" rel="noopener noreferrer" aria-label="Canal de Ariel Gioranelli no YouTube"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12s0-4-1-6c-.5-1-1.5-1.2-2.5-1.3C15.8 4.5 12 4.5 12 4.5s-3.8 0-5.5.2C5.5 4.8 4.5 5 4 6c-1 2-1 6-1 6s0 4 1 6c.5 1 1.5 1.2 2.5 1.3 1.7.2 5.5.2 5.5.2s3.8 0 5.5-.2c1-.1 2-.3 2.5-1.3 1-2 1-6 1-6Z" /><path className="icon-play" d="m10 9 5 3-5 3Z" /></svg><span>YouTube</span></a>
            <a className="footer-social-link footer-social-link--tiktok" href="https://www.tiktok.com/@arielgioranelli" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Ariel Gioranelli"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14.5 4v10.2a4.3 4.3 0 1 1-3.7-4.3" /><path d="M14.5 4c.7 2.3 2.2 3.7 4.5 4.1" /></svg><span>TikTok</span></a>
            <a className="footer-social-link footer-social-link--whatsapp" href={buildWhatsAppUrl(dictionary.whatsapp.default)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /><span>{t("nav.whatsapp")}</span></a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Ariel Gioranelli Surf School.</span><span>{t("footer.rights")}</span></div>
    </footer>
  );
}
