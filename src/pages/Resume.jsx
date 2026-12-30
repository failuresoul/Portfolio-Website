import { Fragment } from 'react'
import Button from '../components/Button'
import PageMeta from '../components/PageMeta'
import achievements from '../data/achievements.json'
import experience from '../data/experience.json'
import isFilled from '../data/isFilled'
import resume from '../data/resume.json'
import { getCpProfiles } from '../lib/cp'
import { getProject } from '../lib/projects'
import { getPublicationGroups, getPublicationMeta } from '../lib/publications'
import styles from './Resume.module.css'

// Only the summary, education, skills, languages and bullets are written for the CV.
// Everything else comes from the same files as the rest of the site.
const publications = getPublicationGroups().flatMap((group) => group.items)
const research = resume.cvResearch.flatMap(({ id, bullets }) => {
  const item = publications.find((publication) => publication.id === id)
  return item ? [{ ...item, bullets }] : []
})
const projects = resume.cvProjects.map(({ slug, bullets }) => ({ ...getProject(slug), bullets }))
const cpProfiles = getCpProfiles().filter((profile) => ['Codeforces', 'CodeChef'].includes(profile.platform))

const join = (parts, separator = ' · ') => parts.filter(isFilled).join(separator)
const withoutProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function Section({ title, children }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Entry({ title, aside, meta, metaAside, url, bullets = [], children }) {
  return (
    <div className={styles.entry}>
      <div className={styles.head}>
        <h3>{title}</h3>
        {aside && <p className={styles.aside}>{aside}</p>}
      </div>
      {(meta || url) && (
        <div className={styles.head}>
          <p className={styles.meta}>
            {meta}
            {meta && url && ' · '}
            {url && <a href={url}>{withoutProtocol(url)}</a>}
          </p>
          {metaAside && <p className={styles.aside}>{metaAside}</p>}
        </div>
      )}
      {children}
      {bullets.length > 0 && (
        <ul>
          {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
      )}
    </div>
  )
}

function Authors({ names }) {
  return names.map((name, i) => (
    <Fragment key={name}>
      {i > 0 && ', '}
      {name === resume.name ? <strong>{name}</strong> : name}
    </Fragment>
  ))
}

export default function Resume() {
  return (
    <article className={styles.cv}>
      <PageMeta path="/resume" />

      <header className={styles.header}>
        <h1>{resume.name}</h1>
        <ul className={styles.contact}>
          <li><a href={`mailto:${resume.email}`}>{resume.email}</a></li>
          <li><a href={resume.phone.href}>{resume.phone.label}</a></li>
          <li>{resume.address}</li>
          {resume.profiles.map((url) => (
            <li key={url}><a href={url}>{withoutProtocol(url)}</a></li>
          ))}
        </ul>
        <div className={styles.download}>
          <Button href={resume.pdf} download>Download PDF</Button>
        </div>
      </header>

      <Section title="Summary">
        <p>{resume.summary}</p>
      </Section>

      <Section title="Education">
        {resume.education.map((item) => (
          <Entry
            key={item.school}
            title={item.school}
            aside={join([item.start, item.end], ' – ')}
            meta={join([item.degree, item.grade])}
            metaAside={item.place}
          />
        ))}
      </Section>

      <Section title="Research">
        {research.map((item) => {
          const authors = item.authors.filter(isFilled)
          return (
            <Entry key={item.id} title={item.title} aside={getPublicationMeta(item)} url={item.links.code} bullets={item.bullets}>
              {authors.length > 0 && <p className={styles.meta}><Authors names={authors} /></p>}
            </Entry>
          )
        })}
        <p className={styles.line}><strong>Shared tasks:</strong> {resume.cvSharedTasks}</p>
      </Section>

      <Section title="Projects">
        {projects.map((project) => (
          <Entry
            key={project.slug}
            title={project.title}
            aside={isFilled(project.period) && project.period}
            meta={join([project.role, project.stack.join(', ')])}
            url={project.repoLinks[0]?.url}
            bullets={project.bullets}
          />
        ))}
      </Section>

      <Section title="Skills">
        {resume.skills.map((group) => (
          <p key={group.label}><strong>{group.label}:</strong> {group.items}</p>
        ))}
        <p><strong>Spoken languages:</strong> {resume.languages}</p>
      </Section>

      <Section title="Leadership">
        {experience.map((entry) => (
          <div key={entry.org} className={`${styles.head} ${styles.row}`}>
            <p><strong>{entry.title}</strong>, {entry.org}</p>
            <p className={styles.aside}>{entry.start} – {entry.end}</p>
          </div>
        ))}
      </Section>

      <Section title="Achievements">
        {achievements.map((item) => (
          <div key={item.event} className={`${styles.head} ${styles.row}`}>
            <p><strong>{item.title}</strong>, {item.event}</p>
            <p className={styles.aside}>{item.year}</p>
          </div>
        ))}
        <p>
          <strong>Competitive programming</strong>,{' '}
          {cpProfiles
            .map((profile) => `${profile.platform} maximum rating ${profile.maxRating} (${profile.solved} solved)`)
            .join('; ')}
        </p>
      </Section>
    </article>
  )
}
