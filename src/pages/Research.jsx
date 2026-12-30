import PageMeta from '../components/PageMeta'
import PublicationList from '../components/PublicationList'
import resume from '../data/resume.json'
import { getPublicationGroups } from '../lib/publications'
import page from '../styles/page.module.css'

export default function Research() {
  return (
    <div className={page.page}>
      <PageMeta title="Research" />
      <h1 className={page.title}>Research</h1>

      <section className={page.section}>
        <h2 className={page.subheading}>Interests</h2>
        <ul className={page.bullets}>
          {resume.researchInterests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </section>

      {getPublicationGroups().map((group) => (
        <section key={group.status} className={page.section}>
          <h2 className={page.subheading}>{group.status}</h2>
          <PublicationList items={group.items} />
        </section>
      ))}
    </div>
  )
}
