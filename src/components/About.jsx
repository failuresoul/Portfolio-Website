import { SiCodechef, SiCodeforces, SiLeetcode } from 'react-icons/si'
import resume from '../data/resume.json'
import page from '../styles/page.module.css'
import styles from './About.module.css'
import AtcoderIcon from './AtcoderIcon'
import Now from './Now'

const { paragraphs, profiles } = resume.home.about
const icons = {
  codeforces: SiCodeforces,
  codechef: SiCodechef,
  leetcode: SiLeetcode,
  atcoder: AtcoderIcon,
}

export default function About() {
  return (
    <section id="about" className={`${page.page} ${styles.layout}`}>
      <div className={styles.about}>
        <h2 className={page.heading}>About</h2>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}

        <ul className={styles.profiles} aria-label="Competitive programming profiles">
          {profiles.map((profile) => {
            const Icon = icons[profile.id]
            return (
              <li key={profile.id}>
                <a href={profile.url}>
                  <Icon aria-hidden="true" /> {profile.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <Now />
    </section>
  )
}
