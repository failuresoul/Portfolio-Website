import { Link } from 'react-router-dom'
import { getSkillGroups } from '../lib/skills'
import page from '../styles/page.module.css'
import LanguageBar from './LanguageBar'
import styles from './Skills.module.css'

const groups = getSkillGroups()

export default function Skills() {
  return (
    <section id="skills" className={page.page}>
      <h2 className={page.heading}>Skills</h2>
      <p>Each skill links to the projects where I used it.</p>

      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className={styles.label}>{group.label}</h3>
            <ul className={styles.items}>
              {group.items.map((skill) => (
                <li key={skill.name}>
                  <Link
                    to={`/projects?skill=${encodeURIComponent(skill.name.toLowerCase())}`}
                    title={`${skill.count} ${skill.count === 1 ? 'project' : 'projects'}`}
                  >
                    {skill.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <LanguageBar />
    </section>
  )
}
