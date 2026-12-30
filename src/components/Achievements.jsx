import achievements from '../data/achievements.json'
import isFilled from '../data/isFilled'
import page from '../styles/page.module.css'
import styles from './Timeline.module.css'

export default function Achievements() {
  return (
    <section id="achievements" className={page.page}>
      <h2 className={page.heading}>Achievements</h2>
      <ul className={styles.list}>
        {achievements.map((item) => (
          <li key={item.event} className={styles.entry}>
            <p className={styles.dates}>{isFilled(item.year) && item.year}</p>
            <div className={styles.text}>
              <h3 className={styles.title}>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
