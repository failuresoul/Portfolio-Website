import { Link, useParams } from 'react-router-dom'
import ProjectLinks from '../components/ProjectLinks'
import { getProject } from '../lib/projects'
import page from '../styles/page.module.css'
import usePageTitle from '../usePageTitle'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const found = project && !project.draft
  usePageTitle(found ? project.title : 'Page not found')

  if (!found) return <NotFound />

  return (
    <article className={page.page}>
      <h1 className={page.title}>{project.title}</h1>
      <p className={page.lead}>{project.oneLiner}</p>
      <p className={page.muted}>{project.stack.join(', ')}</p>
      <ProjectLinks project={project} />
      <p><Link to="/projects" className={page.link}>All projects</Link></p>
    </article>
  )
}
