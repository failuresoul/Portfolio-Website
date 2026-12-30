import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import resume from '../data/resume.json'
import styles from './Footer.module.css'

const icons = { github: FaGithub, linkedin: FaLinkedinIn, email: FaEnvelope }
const links = resume.home.links.filter((link) => link.id in icons)

// Set at build time in vite.config.js, as YYYY-MM-DD
const buildDate = __BUILD_DATE__
const buildDateLabel = new Date(buildDate).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <ul className={styles.links}>
          {links.map((link) => {
            const Icon = icons[link.id]
            return (
              <li key={link.id}>
                <a href={link.href}>
                  <Icon aria-hidden="true" /> {link.label}
                </a>
              </li>
            )
          })}
        </ul>
        <p className={styles.updated}>
          Last updated <time dateTime={buildDate}>{buildDateLabel}</time>
        </p>
      </div>
    </footer>
  )
}
