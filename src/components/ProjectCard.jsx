import { Link } from 'react-router-dom'
import isFilled from '../data/isFilled'
import ProjectLinks from './ProjectLinks'
import styles from './ProjectCard.module.css'

const MAX_TAGS = 4

const monthYear = (date) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function ProjectCard({ project, heading: Heading = 'h3' }) {
  const meta = [project.role, project.period].filter(isFilled).join(' · ')

  return (
    <article className={styles.card}>
      {isFilled(project.image) && (
        <img className={styles.image} src={project.image} alt="" width="640" height="360" loading="lazy" />
      )}

      <div className={styles.body}>
        {/* The link covers the whole card through ::after; the links below sit on top of it */}
        <Heading className={styles.title}>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </Heading>
        <p className={styles.text}>{project.oneLiner}</p>
        {meta && <p className={styles.meta}>{meta}</p>}

        <ul className={styles.tags}>
          {project.stack.slice(0, MAX_TAGS).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>

        <div className={styles.footer}>
          <ProjectLinks project={project} className={styles.links} />
          {project.updatedAt && (
            <p className={styles.updated}>
              Updated <time dateTime={project.updatedAt}>{monthYear(project.updatedAt)}</time>
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
