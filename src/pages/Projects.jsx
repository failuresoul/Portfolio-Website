import { Link, useSearchParams } from 'react-router-dom'
import ProjectGrid from '../components/ProjectGrid'
import { getListedProjects } from '../lib/projects'
import { findSkill, getProjectsBySkill } from '../lib/skills'
import page from '../styles/page.module.css'
import PageMeta from '../components/PageMeta'
import styles from './Projects.module.css'

const projects = getListedProjects()
const categories = [...new Set(projects.map((project) => project.category))]
const toParam = (category) => category.toLowerCase()

export default function Projects() {
  const [searchParams] = useSearchParams()
  // Links from the skills section use ?skill=, the chips below use ?category=. Unknown values show everything.
  const skill = findSkill(searchParams.get('skill'))
  const param = searchParams.get('category')?.toLowerCase()
  const selected = skill ? undefined : categories.find((category) => toParam(category) === param)

  let shown = projects
  if (skill) shown = getProjectsBySkill(skill)
  else if (selected) shown = projects.filter((project) => project.category === selected)

  const chips = [
    { label: 'All', to: '/projects', current: !selected && !skill },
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
        {shown.length} {shown.length === 1 ? 'project' : 'projects'}{skill && ` using ${skill}`}
      </p>
      <ProjectGrid projects={shown} heading="h2" />
    </div>
  )
}
