import { Fragment } from 'react'
import Button from '../components/Button'
import PageMeta from '../components/PageMeta'
import experience from '../data/experience.json'
import isFilled from '../data/isFilled'
import resume from '../data/resume.json'
import { getCpProfiles } from '../lib/cp'
import { getProject } from '../lib/projects'
import { getPublicationGroups, getPublicationMeta } from '../lib/publications'
import styles from './Resume.module.css'

// Only the summary, education, skills, languages and the choice of projects are written for the CV.
// Everything else comes from the same files as the rest of the site.
const projects = resume.cvProjects.map(getProject)
const publications = getPublicationGroups().flatMap((group) => group.items)
const cpProfiles = getCpProfiles().filter((profile) => ['Codeforces', 'CodeChef'].includes(profile.platform))

const projectPaths = resume.cvProjects.map((slug) => `/projects/${slug}`)
// A role that belongs to a listed project is already covered there
const entries = experience.filter((entry) => isFilled(entry.title) && !projectPaths.includes(entry.link))
const roles = entries.filter((entry) => entry.type !== 'Competition')
const competitions = entries.filter((entry) => entry.type === 'Competition')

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

function Entry({ title, date, meta, url, children }) {
  return (
    <div className={styles.entry}>
      <div className={styles.head}>
        <h3>{title}</h3>
        {date && <p className={styles.date}>{date}</p>}
      </div>
      {(meta || url) && (
        <p className={styles.meta}>
          {meta}
          {meta && url && ' · '}
          {url && <a href={url}>{withoutProtocol(url)}</a>}
        </p>
      )}
      {children}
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
      <PageMeta title="Resume" />

      <header className={styles.header}>
        <h1>{resume.name}</h1>
        <p>
          <a href={`mailto:${resume.email}`}>{resume.email}</a> · <a href={resume.phone.href}>{resume.phone.label}</a>{' '}
          · {resume.address}
        </p>
        <p>
          {resume.profiles.map((url, i) => (
            <Fragment key={url}>
              {i > 0 && ' · '}
              <a href={url}>{withoutProtocol(url)}</a>
            </Fragment>
          ))}
        </p>
        <div className={styles.download}>
          <Button href={resume.pdf} download>Download PDF</Button>
        </div>
      </header>

      <Section title="Summary">
        <p>{resume.summary}</p>
      </Section>

      <Section title="Education">
        {resume.education.map((item) => (
          <Entry key={item.school} title={item.school} date={join([item.start, item.end], ' – ')} meta={join([item.degree, item.grade])} />
        ))}
      </Section>

      <Section title="Research">
        {publications.map((item) => {
          const authors = item.authors.filter(isFilled)
          return (
            <Entry key={item.id} title={item.title} meta={getPublicationMeta(item)} url={item.links.code}>
              {authors.length > 0 && <p><Authors names={authors} /></p>}
              {isFilled(item.summary) && <p>{item.summary}</p>}
            </Entry>
          )
        })}
      </Section>

      <Section title="Projects">
        {projects.map((project) => (
          <Entry
            key={project.slug}
            title={project.title}
            date={isFilled(project.period) && project.period}
            meta={join([project.role, project.stack.join(', ')])}
            url={project.repoLinks[0]?.url}
          >
            <p>{project.oneLiner}</p>
            <ul>
              {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </Entry>
        ))}
      </Section>

      <Section title="Skills">
        {resume.skills.map((group) => (
          <p key={group.label}><strong>{group.label}:</strong> {group.items}</p>
        ))}
      </Section>

      <Section title="Leadership and activities">
        {roles.map((entry) => (
          <Entry key={entry.org} title={`${entry.title}, ${entry.org}`} date={join([entry.start, entry.end], ' – ')}>
            {isFilled(entry.summary) && <p>{entry.summary}</p>}
          </Entry>
        ))}
      </Section>

      <Section title="Competitions">
        <ul>
          {competitions.map((entry) => (
            <li key={entry.org}>
              {entry.title}, {entry.org}
              {isFilled(entry.start) && ` (${join([entry.start, entry.end], ' – ')})`}
            </li>
          ))}
          {cpProfiles.map((profile) => (
            <li key={profile.platform}>
              {profile.platform}: max rating {profile.maxRating}, {profile.solved} problems solved
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Languages">
        <p>{resume.languages}</p>
      </Section>
    </article>
  )
}
