import isFilled from '../data/isFilled'
import experience from '../data/experience.json'
import page from '../styles/page.module.css'
import styles from './Timeline.module.css'

const logos = import.meta.glob('../assets/*_logo.webp', { eager: true, import: 'default' })

export default function Timeline() {
  return (
    <section id="experience" className={page.page}>
      <h2 className={page.heading}>Experience and leadership</h2>
      <ul className={styles.list}>
        {experience.map((entry) => (
          <li key={`${entry.org} ${entry.title}`} className={styles.entry}>
            <p className={styles.dates}>{[entry.start, entry.end].filter(isFilled).join(' – ')}</p>
            <div className={styles.text}>
              <h3 className={styles.title}>{entry.title}</h3>
              <p className={styles.org}>{entry.org}</p>
              <p>{entry.summary}</p>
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
