import { useLocale } from "../context/LocaleContext";
import { ArrowIcon } from "./Icons";
import { buildWhatsAppUrl } from "../lib/content";

export function Hero() {
  const { dictionary, t } = useLocale();
  return (
    <section className="hero section-dark" aria-labelledby="hero-title">
      <img className="hero-image" src="/assets/images/hero-surf-action.webp" width="1536" height="1024" alt="Aluno realizando uma manobra de surf durante uma aula na Barra da Tijuca" fetchPriority="high" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /><span>{t("hero.eyebrow")}</span></p>
          <h1 id="hero-title" dangerouslySetInnerHTML={{ __html: t("hero.title") }} />
          <p className="hero-lead">{t("hero.lead")}</p>
          <div className="hero-actions">
            <a className="button button--neon button--large" href={buildWhatsAppUrl(dictionary.whatsapp.default)} target="_blank" rel="noopener noreferrer"><span>{t("hero.primaryCta")}</span><ArrowIcon /></a>
            <a className="button button--outline button--large" href="#servicos">{t("hero.secondaryCta")}</a>
          </div>
          <p className="hero-languages"><span aria-hidden="true">●</span><span>{t("hero.languages")}</span></p>
        </div>
      </div>
    </section>
  );
}
