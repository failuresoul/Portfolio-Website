import { getLanguages } from '../lib/github'
import page from '../styles/page.module.css'
import styles from './LanguageBar.module.css'

const TOP = 6

function getShares() {
  // A notebook is a file format, and its size includes saved output
  const languages = getLanguages().filter((language) => language.name !== 'Jupyter Notebook')
  const total = languages.reduce((sum, language) => sum + language.bytes, 0)
  const share = (items) => (items.reduce((sum, language) => sum + language.bytes, 0) / total) * 100
  const rest = languages.slice(TOP)
  return [
    ...languages.slice(0, TOP).map((language) => ({ name: language.name, percent: share([language]) })),
    ...(rest.length > 0 ? [{ name: 'Other', percent: share(rest) }] : []),
  ].map((item) => ({ ...item, label: `${Math.round(item.percent)}%` }))
}

const shares = getShares()

export default function LanguageBar() {
  if (shares.length === 0) return null

  return (
    <figure className={styles.figure}>
      <h3 className={styles.title}>Languages in my repositories</h3>
      {/* The list below holds the same data as text */}
      <div className={styles.bar} aria-hidden="true">
        {shares.map((item) => (
          <span key={item.name} title={`${item.name}: ${item.label}`} style={{ flexGrow: item.percent }} />
        ))}
      </div>
      <ul className={styles.legend}>
        {shares.map((item) => (
          <li key={item.name}>
            <span className={styles.swatch} aria-hidden="true" />
            {item.name} <span className={styles.value}>{item.label}</span>
          </li>
        ))}
      </ul>
      <figcaption className={page.muted}>
        Share of code by bytes, including team projects. Jupyter notebooks are left out because
        their size includes saved output.
      </figcaption>
    </figure>
  )
}
