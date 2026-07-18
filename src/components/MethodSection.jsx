import { useState } from "react";
import { useLocale } from "../context/LocaleContext";
import { ArrowIcon } from "./Icons";
import { buildWhatsAppUrl } from "../lib/content";

function ReelVideo() {
  const { t } = useLocale();
  const [playing, setPlaying] = useState(false);
  const embedUrl = `https://www.youtube.com/embed/R8AJfXruDqw?autoplay=1&rel=0&playsinline=1&controls=1&fs=1&iv_load_policy=3`;

  return (
    <div className="reel-block" id="video-aula">
      <div className="reel-label"><span>{t("video.kicker")}</span><strong>{t("video.title")}</strong></div>
      <div className="reel-frame">
        {playing ? (
          <iframe src={embedUrl} title={t("video.iframeTitle")} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button className="reel-video-facade" type="button" onClick={() => setPlaying(true)} aria-label={t("video.playAria")}>
            <img
              src="https://i.ytimg.com/vi/R8AJfXruDqw/maxresdefault.jpg"
              alt=""
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/assets/images/ariel-gioranelli-mofio.jpg";
              }}
            />
            <span className="reel-video-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 7.5v9l7-4.5-7-4.5Z" /></svg></span>
            <span className="reel-video-meta"><small>{t("video.playCta")}</small><strong>YouTube ↗</strong></span>
          </button>
        )}
      </div>
      <a className="reel-full-player" href="https://www.youtube.com/watch?v=R8AJfXruDqw" target="_blank" rel="noopener noreferrer">{t("video.fullPlayer")}</a>
    </div>
  );
}

function LegacyCard({ href, image, alt, name, role, ariaLabel }) {
  return (
    <a className="legacy-person" href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
      <img src={image} alt={alt} width="768" height="768" loading="lazy" decoding="async" />
      <div><strong>{name}</strong><span>{role}</span></div>
      <span className="legacy-person-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export function MethodSection() {
  const { dictionary, t } = useLocale();
  return (
    <section className="method" id="metodo" aria-labelledby="method-title">
      <div className="shell method-grid">
        <div className="method-heading">
          <p className="section-kicker">{t("method.kicker")}</p>
          <h2 id="method-title" dangerouslySetInnerHTML={{ __html: t("method.title") }} />
          <p className="method-lead">{t("method.lead")}</p>
        </div>
        <ReelVideo />
        <div className="method-details">
          <p>{t("method.bioOne")}</p>
          <p>{t("method.bioTwo")}</p>
          <div className="surf-legacy" aria-label={t("method.legacyAria")}>
            <p className="surf-legacy-label">{t("method.legacyLabel")}</p>
            <div className="surf-legacy-grid">
              <LegacyCard href="https://www.instagram.com/agioranelli77/" image="/assets/images/andre-gioranelli.webp" alt="André Gioranelli surfando dentro de um tubo" name="André Gioranelli" role={t("method.andreRole")} ariaLabel={t("method.andreInstagramLabel")} />
              <LegacyCard href="https://www.instagram.com/victorgioranelli/" image="/assets/images/victor-gioranelli.webp" alt="Victor Gioranelli surfando uma onda grande" name="Victor Gioranelli" role={t("method.victorRole")} ariaLabel={t("method.victorInstagramLabel")} />
            </div>
          </div>
          <div className="method-credentials">
            <div><strong>{t("method.credentialOneTitle")}</strong><span>{t("method.credentialOneText")}</span></div>
            <div><strong>{t("method.credentialTwoTitle")}</strong><span>{t("method.credentialTwoText")}</span></div>
          </div>
          <div className="method-actions">
            <a className="button button--neon" href={buildWhatsAppUrl(dictionary.whatsapp.default)} target="_blank" rel="noopener noreferrer"><span>{t("method.cta")}</span><ArrowIcon /></a>
            <a className="text-link" href="#equipe"><span className="play-mini" aria-hidden="true">→</span><span>{t("method.link")}</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
