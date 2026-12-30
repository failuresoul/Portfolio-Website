import { Link, useSearchParams } from 'react-router-dom'
import ProjectGrid from '../components/ProjectGrid'
import { getListedProjects } from '../lib/projects'
import page from '../styles/page.module.css'
import PageMeta from '../components/PageMeta'
import styles from './Projects.module.css'

const projects = getListedProjects()
const categories = [...new Set(projects.map((project) => project.category))]
const toParam = (category) => category.toLowerCase()

export default function Projects() {
  const [searchParams] = useSearchParams()
  const param = searchParams.get('category')?.toLowerCase()
  // An unknown category in the URL shows everything
  const selected = categories.find((category) => toParam(category) === param)
  const shown = selected ? projects.filter((project) => project.category === selected) : projects

  const chips = [
    { label: 'All', to: '/projects', current: !selected },
    ...categories.map((category) => ({
      label: category,
      to: `/projects?category=${toParam(category)}`,
      current: category === selected,
    })),
  ]

  return (
    <div className={page.page}>
      <PageMeta title="Projects" />
      <h1 className={page.title}>Projects</h1>

      <nav aria-label="Filter by category">
        <ul className={styles.chips}>
          {chips.map((chip) => (
            <li key={chip.label}>
              <Link to={chip.to} preventScrollReset aria-current={chip.current ? 'true' : undefined}>
                {chip.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <p role="status" className={page.muted}>
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}
      </p>
      <ProjectGrid projects={shown} heading="h2" />
    </div>
  )
}
