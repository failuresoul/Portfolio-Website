import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <PageMeta title="Page not found" />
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
