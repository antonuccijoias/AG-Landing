import { useLocale } from "../context/LocaleContext";
import { teamMembers } from "../lib/content";

export function TeamSection() {
  const { t } = useLocale();
  return (
    <section className="team section-dark" id="equipe" aria-labelledby="team-title">
      <div className="shell">
        <div className="section-heading team-heading"><div><p className="section-kicker">{t("team.kicker")}</p><h2 id="team-title" dangerouslySetInnerHTML={{ __html: t("team.title") }} /></div></div>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className={`team-card${member.featured ? " team-card--featured" : ""}`} key={member.key}>
              <div className="team-photo-slot team-photo-slot--image" data-image-slot={member.key}>
                <img src={member.image} alt={member.alt} width={member.width} height={member.height} loading="lazy" decoding="async" />
              </div>
              <div className="team-card-copy"><h3>{member.name}</h3><p>{t(member.roleKey)}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
