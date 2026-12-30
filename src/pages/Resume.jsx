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

// Only the summary, education, skills, languages and project bullets are written for the CV.
// Everything else comes from the same files as the rest of the site.
const projects = resume.cvProjects.map(({ slug, bullets }) => ({ ...getProject(slug), bullets }))
const publications = getPublicationGroups()
const papers = publications.filter((group) => group.status !== 'Shared task').flatMap((group) => group.items)
const sharedTasks = publications.find((group) => group.status === 'Shared task')?.items ?? []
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
      <PageMeta path="/resume" />

      <header className={styles.header}>
        <h1>{resume.name}</h1>
        <p>
          <a href={`mailto:${resume.email}`}>{resume.email}</a> · <a href={resume.phone.href}>{resume.phone.label}</a>{' '}
          · {resume.address}
        </p>
        <ul className={styles.profiles}>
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
          <Entry key={item.school} title={item.school} date={join([item.start, item.end], ' – ')} meta={join([item.degree, item.grade])} />
        ))}
      </Section>

      <Section title="Research">
        {papers.map((item) => {
          const authors = item.authors.filter(isFilled)
          return (
            <Entry key={item.id} title={item.title} meta={getPublicationMeta(item)} url={item.links.code}>
              {authors.length > 0 && <p><Authors names={authors} /></p>}
              {isFilled(item.summary) && <p>{item.summary}</p>}
            </Entry>
          )
        })}
        {sharedTasks.length > 0 && (
          <Entry title="Shared task participation">
            <ul>
              {sharedTasks.map((item) => <li key={item.id}>{item.title}</li>)}
            </ul>
          </Entry>
        )}
      </Section>

      <Section title="Projects">
        {projects.map((project) => (
          <Entry
            key={project.slug}
            title={project.title}
            date={isFilled(project.period) && project.period}
            meta={project.stack.join(', ')}
            url={project.repoLinks[0]?.url}
          >
            <ul>
              {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </Entry>
        ))}
      </Section>

      <Section title="Skills">
        {resume.skills.map((group) => (
          <p key={group.label}><strong>{group.label}:</strong> {group.items}</p>
        ))}
      </Section>

      <Section title="Leadership">
        {experience.map((entry) => (
          <Entry key={entry.org} title={entry.title} date={`${entry.start} – ${entry.end}`} meta={entry.org}>
            <p>{entry.summary}</p>
          </Entry>
        ))}
      </Section>

      <Section title="Achievements">
        <ul>
          {achievements.map((item) => (
            <li key={item.event}>
              <strong>{item.title}</strong>, {join([item.event, item.year], ', ')}
            </li>
          ))}
          {cpProfiles.map((profile) => (
            <li key={profile.platform}>
              <strong>{profile.platform}</strong>, maximum rating {profile.maxRating}, {profile.solved} problems solved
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
