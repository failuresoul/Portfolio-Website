import { Link } from 'react-router-dom'
import resume from '../data/resume.json'
import { getProjects } from '../lib/projects'
import ProjectLinks from './ProjectLinks'

const { title, subtitle, allRepositories } = resume.home.projects
const projects = getProjects().filter((project) => !project.draft)

export default function ProjectList({ heading: Heading = 'h2' }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        {/* Section Header matching About Me, Education & Skills */}
        <div className="projects-header-top reveal-on-scroll">
          <Heading className="projects-section-big-title">{title}</Heading>
          <p className="projects-section-sub">{subtitle}</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={project.slug} className={`project-card reveal-on-scroll delay-${(i % 3) + 1}`}>
              <div className="project-card-body">
                <div className="project-card-top">
                  <h3 className="project-name"><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
                </div>

                <p className="project-desc">{project.oneLiner}</p>

                <ProjectLinks project={project} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a
            href={allRepositories.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {allRepositories.label}
          </a>
        </div>
      </div>
    </section>
  )
}
