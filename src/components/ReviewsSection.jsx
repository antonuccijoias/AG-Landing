import { useRef } from "react";
import { useLocale } from "../context/LocaleContext";
import { reviews } from "../lib/content";

const googleUrl = "https://maps.app.goo.gl/H8mTkWN8EZuXkv8K6?g_st=com.google.maps.preview.copy";

export function ReviewsSection() {
  const { language, t } = useLocale();
  const trackRef = useRef(null);
  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.max(280, track.clientWidth * 0.82), behavior: "smooth" });
  };

  return (
    <section className="reviews section-dark" id="depoimentos" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="section-heading section-heading--controls">
          <div><p className="section-kicker">{t("reviews.kicker")}</p><h2 id="reviews-title" dangerouslySetInnerHTML={{ __html: t("reviews.title") }} /></div>
          <div className="reviews-heading-actions">
            <a className="google-rating" href={googleUrl} target="_blank" rel="noopener noreferrer" aria-label={t("reviews.ratingSummaryAria")}>
              <span className="google-rating-stars" aria-hidden="true">★★★★★</span>
              <span className="google-rating-copy"><strong>{t("reviews.ratingSummary")}</strong><small>{t("reviews.ratingCount")}</small></span>
            </a>
            <div className="slider-controls">
              <button type="button" onClick={() => scroll(-1)} aria-label={t("accessibility.previousReview")}>←</button>
              <button type="button" onClick={() => scroll(1)} aria-label={t("accessibility.nextReview")}>→</button>
            </div>
          </div>
        </div>
        <div className="reviews-track" ref={trackRef} tabIndex="0">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-card-head"><span className="review-context">{review.tag[language]}</span><div className="review-stars" aria-label={t("reviews.rating")}>★★★★★</div></div>
              <blockquote lang={review.language} title={review.text}>“{review.excerpt || review.text}”</blockquote>
              <div className="review-author">
                <img className="review-avatar" src={review.avatar} alt="" loading="lazy" decoding="async" />
                <div className="review-author-copy"><strong>{review.name}</strong><small><span className="review-google-mark" aria-hidden="true">G</span>{t("reviews.source")}</small></div>
                <span className="review-date">{review.date[language]}</span>
              </div>
            </article>
          ))}
        </div>
        <a className="button button--outline reviews-link" href={googleUrl} target="_blank" rel="noopener noreferrer">{t("reviews.cta")}</a>
      </div>
    </section>
  );
}
