import now from '../data/now.json'
import page from '../styles/page.module.css'
import styles from './Now.module.css'

export default function Now() {
  return (
    <div className={styles.now}>
      <h2 className={page.heading}>Now</h2>
      <ul className={styles.items}>
        {now.map((item) => (
          <li key={item.text}>
            <span className={styles.month}>{item.month}</span>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
