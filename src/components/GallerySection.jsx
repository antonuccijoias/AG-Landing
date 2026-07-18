import { useRef } from "react";
import { useLocale } from "../context/LocaleContext";
import { galleryItems } from "../lib/content";
import { InstagramIcon } from "./Icons";

export function GallerySection() {
  const { t } = useLocale();
  const trackRef = useRef(null);
  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.max(280, track.clientWidth * 0.82), behavior: "smooth" });
  };

  return (
    <section className="gallery" id="galeria" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="section-heading section-heading--controls">
          <div><p className="section-kicker">{t("gallery.kicker")}</p><h2 id="gallery-title" dangerouslySetInnerHTML={{ __html: t("gallery.title") }} /></div>
          <div className="gallery-heading-actions">
            <a className="gallery-instagram" href="https://www.instagram.com/ariel_gioranelli/" target="_blank" rel="noopener noreferrer" aria-label={t("gallery.instagramAria")}>
              <InstagramIcon />
              <span className="gallery-instagram-label gallery-instagram-label--full">{t("gallery.instagramCta")}</span>
              <span className="gallery-instagram-label gallery-instagram-label--compact" aria-hidden="true">Instagram</span>
              <span aria-hidden="true">↗</span>
            </a>
            <div className="slider-controls gallery-controls">
              <button type="button" onClick={() => scroll(-1)} aria-label={t("accessibility.previousImage")}>←</button>
              <button type="button" onClick={() => scroll(1)} aria-label={t("accessibility.nextImage")}>→</button>
            </div>
          </div>
        </div>
        <div className="gallery-grid" ref={trackRef} tabIndex="0">
          {galleryItems.map((item) => (
            <figure className={`gallery-item ${item.className}`} key={item.src}>
              <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
        <div className="gallery-credit"><span>{t("gallery.photoCredit")}</span><a href="https://www.instagram.com/ninainpixels/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da fotógrafa Nina in Pixels">@ninainpixels <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  );
}
