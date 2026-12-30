import styles from './ProjectLinks.module.css'

// Code, demo and paper links of one project; missing ones are left out
export default function ProjectLinks({ project, className = '' }) {
  const links = [
    ...project.repoLinks,
    { label: 'Demo', url: project.links.demo },
    { label: 'Paper', url: project.links.paper },
  ].filter((link) => link.url)

  if (links.length === 0) return null

  return (
    <ul className={`${styles.links} ${className}`.trim()}>
      {links.map((link) => (
        <li key={link.url}>
          <a href={link.url} aria-label={`${link.label}: ${project.title}`}>{link.label}</a>
        </li>
      ))}
    </ul>
  )
}
