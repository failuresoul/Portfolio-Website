import { FaEnvelope, FaGithub, FaGoogleScholar, FaLinkedinIn } from 'react-icons/fa6'
import profileImage from '../assets/profile.webp'
import isFilled from '../data/isFilled'
import now from '../data/now.json'
import resume from '../data/resume.json'
import Button from './Button'
import styles from './Hero.module.css'

const icons = { github: FaGithub, linkedin: FaLinkedinIn, email: FaEnvelope, scholar: FaGoogleScholar }
const links = resume.home.links.filter((link) => isFilled(link.href))

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.name}>{resume.name}</h1>
        <p className={styles.intro}>{resume.home.intro}</p>
        <p className={styles.now}>
          <span className={styles.nowLabel}>Currently:</span> {now[0].text}
        </p>

        <div className={styles.actions}>
          <Button to="/projects">View projects</Button>
          <Button to="/resume" variant="secondary">Resume</Button>
          <Button href={resume.pdf} variant="secondary" download>Download PDF</Button>
        </div>

        <ul className={styles.links}>
          {links.map((link) => {
            const Icon = icons[link.id]
            return (
              <li key={link.id}>
                <a href={link.href} aria-label={link.label} title={link.label}>
                  <Icon aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <img
        className={styles.photo}
        src={profileImage}
        alt={resume.name}
        width="320"
        height="320"
        fetchPriority="high"
      />
    </section>
  )
}
