import ProjectCard from './ProjectCard'
import styles from './ProjectGrid.module.css'

export default function ProjectGrid({ projects, heading }) {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} heading={heading} />
        </li>
      ))}
    </ul>
  )
}
