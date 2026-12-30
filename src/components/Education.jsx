import { FaGraduationCap, FaBuildingColumns, FaSchool } from 'react-icons/fa6'
import resume from '../data/resume.json'

const { title, subtitle, items } = resume.home.education

const icons = {
  university: FaGraduationCap,
  college: FaBuildingColumns,
  school: FaSchool
}

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        {/* Top Prominent Section Header */}
        <div className="education-header-top reveal-on-scroll">
          <h2 className="education-section-big-title">{title}</h2>
          <p className="education-section-sub">{subtitle}</p>
        </div>

        <div className="education-timeline">
          {items.map((edu, i) => {
            const Icon = icons[edu.id]
            return (
              <div key={i} className={`education-item reveal-on-scroll delay-${i + 1}`}>
                {/* Clean Minimalist Timeline Connector */}
                <div className="edu-connector">
                  <div className="edu-dot">
                    <Icon className="edu-dot-svg" />
                  </div>
                  {i < items.length - 1 && (
                    <div className="edu-line" />
                  )}
                </div>

                {/* Clean Refined Card with Design Shade */}
                <div className="education-card">
                  <div className="edu-card-top-shade" />
                  <div className="education-card-header">
                    <div className="edu-level-badge">
                      {edu.level}
                    </div>
                    <span className="edu-period">📅 {edu.period}</span>
                  </div>

                  <h3 className="edu-degree">{edu.degree}</h3>
                  <div className="edu-institution">
                    <span className="edu-inst-icon">🏛️</span>
                    <span>{edu.institution}</span>
                  </div>
                  <div className="edu-location">
                    <span>📍 {edu.location}</span>
                    <span className="edu-grade-badge">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
