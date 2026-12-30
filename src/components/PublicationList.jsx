import isFilled from '../data/isFilled'
import resume from '../data/resume.json'
import page from '../styles/page.module.css'
import styles from './PublicationList.module.css'

const linkLabels = { pdf: 'PDF', arxiv: 'arXiv', code: 'Code', slides: 'Slides' }

function Authors({ names }) {
  return (
    <p className={styles.authors}>
      {names.map((name, i) => (
        <span key={name}>
          {i > 0 && ', '}
          {name === resume.name ? <strong>{name}</strong> : name}
        </span>
      ))}
    </p>
  )
}

function Publication({ item }) {
  const authors = item.authors.filter(isFilled)
  // Some venue names already contain the year
  const year = isFilled(item.venue) && item.venue.includes(item.year) ? null : item.year
  const meta = [item.status, item.venue, year].filter(isFilled).join(' · ')
  const links = Object.keys(linkLabels).filter((key) => isFilled(item.links[key]))

  return (
    <li className={styles.item}>
      <h3 className={styles.title}>{item.title}</h3>
      {authors.length > 0 && <Authors names={authors} />}
      <p className={styles.meta}>{meta}</p>
      {isFilled(item.summary) && <p>{item.summary}</p>}
      {item.tags.length > 0 && <p className={styles.tags}>{item.tags.join(', ')}</p>}
      {links.length > 0 && (
        <p className={styles.links}>
          {links.map((key) => (
            <a key={key} href={item.links[key]} className={page.link} aria-label={`${linkLabels[key]}: ${item.title}`}>
              {linkLabels[key]}
            </a>
          ))}
        </p>
      )}
    </li>
  )
}

export default function PublicationList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => <Publication key={item.id} item={item} />)}
    </ul>
  )
}
