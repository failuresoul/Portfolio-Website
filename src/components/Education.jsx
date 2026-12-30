import resume from '../data/resume.json'
import page from '../styles/page.module.css'
import styles from './Timeline.module.css'

export default function Education() {
  return (
    <section id="education" className={page.page}>
      <h2 className={page.heading}>Education</h2>
      <ul className={styles.list}>
        {resume.education.map((item) => (
          <li key={item.school} className={styles.entry}>
            <p className={styles.dates}>{item.start} – {item.end}</p>
            <div className={styles.text}>
              <h3 className={styles.title}>{item.degree}</h3>
              <p>{item.school}, {item.place}</p>
              <p className={styles.org}>{item.grade}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
