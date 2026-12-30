import { Link, useParams } from 'react-router-dom'
import ProjectLinks from '../components/ProjectLinks'
import { getProject } from '../lib/projects'
import usePageTitle from '../usePageTitle'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const found = project && !project.draft
  usePageTitle(found ? project.title : 'Page not found')

  if (!found) return <NotFound />

  return (
    <article className="section projects-section">
      <div className="container">
        <h1 className="projects-section-big-title">{project.title}</h1>
        <p className="projects-section-sub">{project.oneLiner}</p>
        <div className="project-card-body">
          <ProjectLinks project={project} />
        </div>
        <Link to="/projects" className="btn-secondary">All projects</Link>
      </div>
    </article>
  )
}
