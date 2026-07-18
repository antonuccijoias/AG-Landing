import { useLocale } from "../context/LocaleContext";
import { ArrowIcon } from "./Icons";
import { buildWhatsAppUrl } from "../lib/content";

export function FinalCta() {
  const { dictionary, t } = useLocale();
  return (
    <section className="final-cta" aria-labelledby="cta-title">
      <div className="final-cta-pattern" aria-hidden="true" />
      <div className="shell final-cta-inner">
        <p className="section-kicker">{t("cta.kicker")}</p><h2 id="cta-title">{t("cta.title")}</h2><p>{t("cta.text")}</p>
        <a className="button button--neon button--large" href={buildWhatsAppUrl(dictionary.whatsapp.default)} target="_blank" rel="noopener noreferrer"><span>{t("cta.button")}</span><ArrowIcon /></a>
        <small>{t("cta.note")}</small>
      </div>
    </section>
  );
}
