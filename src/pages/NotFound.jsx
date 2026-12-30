import { Link } from 'react-router-dom'
import usePageTitle from '../usePageTitle'
import styles from './NotFound.module.css'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <div className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>This page does not exist, or its address has changed.</p>
      <p className={styles.links}>
        <Link to="/">Go to the home page</Link>
        <Link to="/projects">See projects</Link>
      </p>
    </div>
  )
}
