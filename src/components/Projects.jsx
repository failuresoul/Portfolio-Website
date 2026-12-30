import { title, subtitle, allRepositories, projects } from '../data/projects.config.json'

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        {/* Section Header matching About Me, Education & Skills */}
        <div className="projects-header-top reveal-on-scroll">
          <h2 className="projects-section-big-title">{title}</h2>
          <p className="projects-section-sub">{subtitle}</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={project.name} className={`project-card reveal-on-scroll delay-${(i % 3) + 1}`}>
              <div className="project-card-body">
                <div className="project-card-top">
                  <h3 className="project-name">{project.name}</h3>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech} className="project-tech">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-primary"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    {project.githubLabel ?? 'GitHub'}
                  </a>
                  {project.extraLink && (
                    <a
                      href={project.extraLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                    >
                      {project.extraLink.label}
                    </a>
                  )}
                </div>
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
