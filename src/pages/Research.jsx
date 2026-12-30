import resume from '../data/resume.json'
import isFilled from '../data/isFilled'
import usePageTitle from '../usePageTitle'

export default function Research() {
  usePageTitle('Research')

  return (
    <section className="section projects-section">
      <div className="container">
        <h1 className="projects-section-big-title">Research</h1>
        <div className="projects-grid">
          {resume.research.map((item) => (
            <article key={item.title} className="project-card">
              <div className="project-card-body">
                <h2 className="project-name">{item.title}</h2>
                <div style={{ flex: 1 }}>
                  {isFilled(item.date) && <p className="project-desc">{item.date}</p>}
                  <p className="project-desc">{item.subtitle}</p>
                  {item.bullets.map((bullet) => <p key={bullet} className="project-desc">{bullet}</p>)}
                </div>
                <div className="project-links">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
