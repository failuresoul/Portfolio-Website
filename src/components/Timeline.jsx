import { Link } from 'react-router-dom'
import isFilled from '../data/isFilled'
import experience from '../data/experience.json'
import page from '../styles/page.module.css'
import styles from './Timeline.module.css'

const logos = import.meta.glob('../assets/*_logo.webp', { eager: true, import: 'default' })
const entries = experience.filter((entry) => isFilled(entry.title))

function Title({ entry }) {
  if (!isFilled(entry.link)) return entry.title
  if (entry.link.startsWith('/')) return <Link to={entry.link} className={page.link}>{entry.title}</Link>
  return <a href={entry.link} className={page.link}>{entry.title}</a>
}

export default function Timeline() {
  return (
    <section id="experience" className={page.page}>
      <h2 className={page.heading}>Experience</h2>
      <ul className={styles.list}>
        {entries.map((entry) => (
          <li key={`${entry.org} ${entry.title}`} className={styles.entry}>
            <p className={styles.dates}>{[entry.start, entry.end].filter(isFilled).join(' – ')}</p>
            <div className={styles.text}>
              <h3 className={styles.title}><Title entry={entry} /></h3>
              <p className={styles.org}>{entry.org} · {entry.type}</p>
              {isFilled(entry.summary) && <p>{entry.summary}</p>}
            </div>
            {entry.logo && (
              <img
                className={styles.logo}
                src={logos[`../assets/${entry.logo}`]}
                alt=""
                width="96"
                height="40"
                loading="lazy"
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
