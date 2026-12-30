import { Link, useParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import ProjectLinks from '../components/ProjectLinks'
import ProjectReadme from '../components/ProjectReadme'
import isFilled from '../data/isFilled'
import { getListedProjects } from '../lib/projects'
import page from '../styles/page.module.css'
import NotFound from './NotFound'
import styles from './ProjectDetail.module.css'

const projects = getListedProjects()

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  if (index === -1) return <NotFound />

  const project = projects[index]
  const previous = projects[index - 1]
  const next = projects[index + 1]

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.period },
    { label: 'Stack', value: project.stack.join(', ') },
  ].filter((item) => isFilled(item.value))

  const caseStudy = [
    { label: 'Problem', text: project.problem },
    { label: 'Approach', text: project.approach },
    { label: 'Result', text: project.result },
  ].filter((item) => isFilled(item.text))

  return (
    <article key={slug} className={page.page}>
      <PageMeta title={project.title} description={project.oneLiner} />

      <header className={styles.header}>
        <h1 className={page.title}>{project.title}</h1>
        <p className={page.lead}>{project.oneLiner}</p>
        <dl className={styles.meta}>
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <ProjectLinks project={project} />
      </header>

      {caseStudy.length > 0 && (
        <section className={styles.caseStudy} aria-label="Case study">
          {caseStudy.map((item) => (
            <div key={item.label}>
              <h2 className={page.subheading}>{item.label}</h2>
              <p>{item.text}</p>
            </div>
          ))}
        </section>
      )}

      {project.hasReadme && <ProjectReadme repo={project.repo} />}

      <nav className={styles.pager} aria-label="More projects">
        {previous && (
          <Link to={`/projects/${previous.slug}`} className={styles.previous}>
            <span>Previous</span> {previous.title}
          </Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} className={styles.next}>
            <span>Next</span> {next.title}
          </Link>
        )}
      </nav>
    </article>
  )
}
