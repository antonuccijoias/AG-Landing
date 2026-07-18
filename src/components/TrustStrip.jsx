import { useLocale } from "../context/LocaleContext";

const items = ["experience", "students", "private", "gear"];

export function TrustStrip() {
  const { t } = useLocale();
  return (
    <section className="trust-strip" aria-label={t("accessibility.differentials")}>
      <div className="shell trust-shell"><div className="trust-grid">
        {items.map((item) => <article className="trust-item" key={item}><strong className="trust-value">{t(`trust.${item}Value`)}</strong><h3>{t(`trust.${item}Label`)}</h3></article>)}
      </div></div>
    </section>
  );
}
