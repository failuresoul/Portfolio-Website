import resume from '../data/resume.json'
import isFilled from '../data/isFilled'
import { getCpProfiles } from '../lib/cp'
import PageMeta from '../components/PageMeta'

const cpProfiles = getCpProfiles().filter((profile) => ['Codeforces', 'CodeChef'].includes(profile.platform))

function printResume() {
  // Force desktop-width viewport so mobile/tablet prints like a laptop
  const viewportMeta = document.querySelector('meta[name="viewport"]')
  const originalContent = viewportMeta ? viewportMeta.content : 'width=device-width, initial-scale=1.0'

  if (viewportMeta) {
    viewportMeta.content = 'width=1200, initial-scale=1.0'
  }

  // Small delay to let the browser reflow at the new width before printing
  setTimeout(() => {
    window.print()
    // Restore original viewport after print dialog opens
    setTimeout(() => {
      if (viewportMeta) {
        viewportMeta.content = originalContent
      }
    }, 1500)
  }, 300)
}

function Section({ title, children }) {
  return (
    <section className="cv-section">
      <h2 className="cv-section-heading">{title}</h2>
      <hr className="cv-rule" />
      {children}
    </section>
  )
}

function Entry({ title, date, subtitle, note, links = [], bullets = [] }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry-row">
        <h3 className="cv-entry-org">{title}</h3>
        {isFilled(date) && <span className="cv-entry-date">{date}</span>}
      </div>
      <div className="cv-entry-row">
        <span className="cv-entry-sub">{subtitle}</span>
        {note && <span className="cv-entry-sub cv-right">{note}</span>}
        {links.length > 0 && (
          <span className="cv-entry-links">
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            ))}
          </span>
        )}
      </div>
      {bullets.length > 0 && (
        <ul className="cv-bullets">
          {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
      )}
    </div>
  )
}

export default function Resume() {
  return (
    <div className="cv-page">
      <PageMeta title="Resume" />
      <div className="cv-action-bar no-print">
        <div className="cv-action-inner">
          <button className="cv-print-btn" onClick={printResume}>Print or save as PDF</button>
        </div>
      </div>

      <article className="cv-paper" id="resume-content">
        <div className="cv-header">
          <h1 className="cv-name">{resume.name}</h1>
          <div className="cv-contacts">
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
            <a href={resume.phone.href}>{resume.phone.label}</a>
            <span>{resume.address}</span>
          </div>
          <div className="cv-contacts cv-profiles">
            {resume.profiles.map((profile) => (
              <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer">{profile.label}</a>
            ))}
          </div>
        </div>

        <Section title="Summary">
          <p className="cv-skill-line">{resume.summary}</p>
        </Section>

        <Section title="Education">
          {resume.education.map((item) => <Entry key={item.title} {...item} />)}
        </Section>

        <Section title="Research">
          {resume.research.map((item) => <Entry key={item.title} {...item} />)}
        </Section>

        <Section title="Selected projects">
          {resume.projects.map((item) => <Entry key={item.title} {...item} />)}
        </Section>

        <Section title="Technical skills">
          {resume.skills.map((group) => (
            <p key={group.label} className="cv-skill-line"><strong>{group.label}:</strong> {group.items}</p>
          ))}
        </Section>

        <Section title="Achievements">
          <ul className="cv-bullets">
            {resume.achievements.map((item) => (
              <li key={item.title}><strong>{item.title}:</strong> {item.detail}</li>
            ))}
            {cpProfiles.map((profile) => (
              <li key={profile.platform}>
                <strong>{profile.platform}:</strong> max rating {profile.maxRating}, {profile.solved} problems solved
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Leadership">
          {resume.leadership.map((item) => <Entry key={item.title} {...item} />)}
        </Section>

        <Section title="Languages">
          <p className="cv-skill-line">{resume.languages}</p>
        </Section>
      </article>
    </div>
  )
}
