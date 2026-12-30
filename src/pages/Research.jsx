import resume from '../data/resume.json'
import isFilled from '../data/isFilled'
import page from '../styles/page.module.css'
import PageMeta from '../components/PageMeta'

export default function Research() {
  return (
    <div className={page.page}>
      <PageMeta title="Research" />
      <h1 className={page.title}>Research</h1>
      {resume.research.map((item) => (
        <article key={item.title} className={page.entry}>
          <h2 className={page.subheading}>{item.title}</h2>
          <p className={page.muted}>{[item.date, item.subtitle].filter(isFilled).join(' · ')}</p>
          {item.bullets.length > 0 && (
            <ul className={page.bullets}>
              {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          )}
          {item.links.map((link) => (
            <p key={link.url}><a href={link.url} className={page.link}>{link.label}</a></p>
          ))}
        </article>
      ))}
    </div>
  )
}
