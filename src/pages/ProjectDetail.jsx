import { Link, useParams } from 'react-router-dom'
import ProjectLinks from '../components/ProjectLinks'
import { projects } from '../data/projects.config.json'
import usePageTitle from '../usePageTitle'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageTitle(project ? project.name : 'Page not found')

  if (!project) return <NotFound />

  return (
    <article className="section projects-section">
      <div className="container">
        <h1 className="projects-section-big-title">{project.name}</h1>
        <p className="projects-section-sub">{project.description}</p>
        <div className="project-card-body">
          <ProjectLinks project={project} />
        </div>
        <Link to="/projects" className="btn-secondary">All projects</Link>
      </div>
    </article>
  )
}
