import { useEffect, useRef, useState } from "react";
import { useLocale } from "../context/LocaleContext";
import {
  buildWhatsAppUrl,
  serviceAccents,
  serviceBadges,
  serviceImages,
  serviceOrder,
} from "../lib/content";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

function ServiceDialog({ serviceKey, onClose }) {
  const { dictionary, t } = useLocale();
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const service = serviceKey ? dictionary.servicesData[serviceKey] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !service) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    dialog.scrollTop = 0;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [service, serviceKey]);

  if (!serviceKey || !service) return null;

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open && typeof dialog.close === "function") dialog.close();
    else onClose();
  };

  const handleBackdropClick = (event) => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeDialog();
  };

  const message = dictionary.whatsapp.service.replace("{service}", service.title);
  const style = {
    "--dialog-accent": serviceAccents[serviceKey] || "#deb7ff",
    "--dialog-image": `url("${serviceImages[serviceKey]}")`,
  };

  return (
    <dialog
      className="service-dialog"
      id="service-dialog"
      ref={dialogRef}
      data-service={serviceKey}
      style={style}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <div className="service-dialog-shell">
        <div className="dialog-media">
          <img id="dialog-image" src={serviceImages[serviceKey]} alt={service.title} width="900" height="1200" />
          <div className="dialog-media-shade" aria-hidden="true" />
          <span className="dialog-location">Barra da Tijuca <i aria-hidden="true" /> Rio de Janeiro</span>
        </div>
        <div className="dialog-content">
          <div className="dialog-close-form">
            <button className="dialog-close" type="button" aria-label={t("accessibility.close")} onClick={closeDialog}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="dialog-scroll" ref={scrollRef}>
            <div className="dialog-heading">
              <div className="dialog-icon" id="dialog-icon" aria-hidden="true" />
              <p className="section-kicker">{t("dialog.kicker")}</p>
              <h2 id="dialog-title">{service.title}</h2>
              <p className="dialog-summary" id="dialog-summary">{service.summary}</p>
            </div>
            <div className="dialog-benefits">
              <h3>{t("dialog.includes")}</h3>
              <ul id="dialog-benefits">{service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
            </div>
            <div className="dialog-audience">
              <span className="dialog-audience-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 4V2M12 22v-2M4 12H2M22 12h-2" /></svg></span>
              <p><strong>{t("dialog.forWhom")}</strong><span id="dialog-audience">{service.audience}</span></p>
            </div>
          </div>
          <div className="dialog-conversion">
            <a className="button button--neon" id="dialog-whatsapp" href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="dialog-whatsapp-icon" />
              <span>{t("dialog.cta")}</span>
              <ArrowIcon className="dialog-cta-arrow" />
            </a>
            <small>{t("dialog.reassurance")}</small>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function ServicesSection() {
  const { dictionary, language, t } = useLocale();
  const [activeService, setActiveService] = useState(null);

  return (
    <section className="services section-dark" id="servicos" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading services-heading"><div>
          <p className="section-kicker">{t("services.kicker")}</p>
          <h2 id="services-title" dangerouslySetInnerHTML={{ __html: t("services.title") }} />
        </div></div>
        <div className="services-grid" id="services-grid" aria-live="polite">
          {serviceOrder.map((key, index) => {
            const service = dictionary.servicesData[key];
            const badge = serviceBadges[language]?.[key];
            return (
              <article className={`service-card${index === 0 ? " service-card--featured" : ""}`} style={{ "--service-accent": serviceAccents[key] }} data-service-card={key} key={key}>
                <div className="service-card-image">
                  <img src={serviceImages[key]} alt={service.title} loading="lazy" decoding="async" />
                  {badge && <span className="service-badge">{badge}</span>}
                </div>
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <button className="service-open" type="button" onClick={() => setActiveService(key)} aria-label={`${t("services.details")}: ${service.title}`}>+ {t("services.details")}</button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <ServiceDialog serviceKey={activeService} onClose={() => setActiveService(null)} />
    </section>
  );
}
