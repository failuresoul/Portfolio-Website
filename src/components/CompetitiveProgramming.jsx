import { getCpProfiles } from '../lib/cp'
import page from '../styles/page.module.css'
import styles from './CompetitiveProgramming.module.css'

const profiles = getCpProfiles()
// The oldest of the fetch dates, in case one platform came from the snapshot
const updated = profiles.map((profile) => profile.fetchedAt).sort()[0]

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function CompetitiveProgramming() {
  if (profiles.length === 0) return null

  return (
    <section id="competitive-programming" className={page.page}>
      <h2 className={page.heading}>Competitive programming</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col" className={styles.number}>Rating</th>
            <th scope="col" className={styles.number}>Max</th>
            <th scope="col" className={styles.number}>Solved</th>
            <th scope="col">Profile</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((profile) => (
            <tr key={profile.platform}>
              <th scope="row">{profile.platform}</th>
              <td className={styles.number}>{profile.rating ?? '–'}</td>
              <td className={styles.number}>{profile.maxRating ?? '–'}</td>
              <td className={styles.number}>{profile.solved}</td>
              <td>
                <a href={profile.url} className={page.link} aria-label={`View ${profile.handle} on ${profile.platform}`}>
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={page.muted}>
        Read from each platform on <time dateTime={updated}>{formatDate(updated)}</time>. VJudge collects problems
        from many judges, so some of them may also be counted in the other rows.
      </p>
    </section>
  )
}
