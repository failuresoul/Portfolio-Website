import { Link } from 'react-router-dom'
import { getListedProjects } from '../lib/projects'
import page from '../styles/page.module.css'
import ProjectGrid from './ProjectGrid'

const featured = getListedProjects().filter((project) => project.featured)

export default function SelectedProjects() {
  return (
    <section id="projects" className={page.page}>
      <h2 className={page.heading}>Selected projects</h2>
      <ProjectGrid projects={featured} />
      <p><Link to="/projects" className={page.link}>All projects →</Link></p>
    </section>
  )
}
