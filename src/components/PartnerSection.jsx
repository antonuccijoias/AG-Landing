import { useEffect, useRef, useState } from "react";
import { useLocale } from "../context/LocaleContext";

function fallbackCopy(value) {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

export function PartnerSection() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef();
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copyCoupon = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText("ARIELSURF");
      else if (!fallbackCopy("ARIELSURF")) throw new Error("Copy failed");
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="sun-partner" id="parceiros" aria-labelledby="sun-title">
      <div className="shell sun-grid">
        <div className="sun-copy"><p className="section-kicker">{t("partner.kicker")}</p><h2 id="sun-title" dangerouslySetInnerHTML={{ __html: t("partner.title") }} /><p>{t("partner.text")}</p></div>
        <div className="sun-visual"><div className="sun-brand-stage">
          <span className="sun-brand-orbit sun-brand-orbit--outer" aria-hidden="true" /><span className="sun-brand-orbit sun-brand-orbit--inner" aria-hidden="true" />
          <a className="sun-brand-card sun-brand-card--pure" href="https://biozenthi.com.br/produtos/puresun-protetor-solar-facial-fps-73-fpuva-91-45g/" target="_blank" rel="noopener noreferrer" aria-label={t("partner.pureSunLink")}><span className="sun-brand-external" aria-hidden="true">↗</span><img src="/assets/images/pure-sun.webp" alt="PureSun" width="468" height="468" loading="lazy" decoding="async" /></a>
          <a className="sun-brand-card sun-brand-card--bio" href="https://biozenthi.com.br/" target="_blank" rel="noopener noreferrer" aria-label={t("partner.biozenthiLink")}><span className="sun-brand-label">{t("partner.developedBy")}</span><span className="sun-brand-external" aria-hidden="true">↗</span><img src="/assets/images/bio-zenthi.webp" alt="Biozenthi Dermocosméticos" width="936" height="505" loading="lazy" decoding="async" /></a>
        </div></div>
        <div className="coupon">
          <span>{t("partner.couponLabel")}</span>
          <button className={`coupon-copy${copied ? " is-copied" : ""}`} type="button" onClick={copyCoupon} aria-label={t("partner.copyAria")}>
            <strong>ARIELSURF</strong><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg><span className="coupon-copy-status" aria-live="polite">{t(copied ? "partner.copied" : "partner.copyCode")}</span>
          </button>
          <span>{t("partner.couponValue")}</span>
        </div>
      </div>
      <div className="shell supporters"><span>{t("partner.supporters")}</span><div className="supporter-logos">
        <a className="supporter-link supporter-link--flake" href="https://flakeshorts.com.br/" target="_blank" rel="noopener noreferrer" aria-label="Flake Shorts"><img src="/assets/images/flake.svg" alt="Flake Shorts" loading="lazy" decoding="async" /></a>
        <a className="supporter-link supporter-link--pedra" href="https://www.escolapedradagavea.eco.br/" target="_blank" rel="noopener noreferrer" aria-label="Escola Pedra da Gávea"><img src="/assets/images/pedra-gavea.png" alt="Escola Pedra da Gávea" loading="lazy" decoding="async" /></a>
        <a className="supporter-link supporter-link--true-paleo" href="https://truepaleo.com.br/" target="_blank" rel="noopener noreferrer" aria-label="True Paleo"><img src="/assets/images/true-paleo.svg" alt="True Paleo" loading="lazy" decoding="async" /></a>
      </div></div>
    </section>
  );
}
