import { title, subtitle, roles } from '../data/experience.json'
import isFilled from '../data/isFilled'

const logos = import.meta.glob('../assets/*_logo.png', { eager: true, import: 'default' })

export default function ClubActivities() {
  return (
    <section className="section club-section" id="clubs">
      <div className="container">
        {/* Header aligned with About, Education, Skills, and Projects */}
        <div className="club-header-top reveal-on-scroll">
          <h2 className="club-section-big-title">{title}</h2>
          <p className="club-section-sub">{subtitle}</p>
        </div>

        <div className="club-grid">
          {roles.map((activity, i) => {
            return (
              <div key={i} className={`club-card reveal-on-scroll delay-${i + 1}`} style={{ '--club-color': activity.color }}>
                {/* Top accent line */}
                <div className="club-card-accent" style={{ background: `linear-gradient(90deg, ${activity.color}, transparent)` }} />

                {/* Prominent Official Logo on Top */}
                <div className="club-logo-banner">
                  <div className="club-logo-img-wrap">
                    <img
                      src={logos[`../assets/${activity.logo}`]}
                      alt={activity.organization}
                      className="club-logo-img"
                    />
                  </div>
                </div>

                <div className="club-card-top-info">
                  <div className="club-category-badge">
                    {activity.category}
                  </div>
                  {isFilled(activity.period) && <span className="club-period">📅 {activity.period}</span>}
                </div>

                <h3 className="club-role">{activity.role}</h3>
                <p className="club-org">
                  🏛️ {activity.organization}
                </p>
                {isFilled(activity.desc) && <p className="club-desc">{activity.desc}</p>}

                <div className="club-tags">
                  {activity.tags.map((tag, j) => (
                    <span key={j} className="club-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
