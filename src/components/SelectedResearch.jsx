import { Link } from 'react-router-dom'
import { getTopPublications } from '../lib/publications'
import page from '../styles/page.module.css'
import PublicationList from './PublicationList'

export default function SelectedResearch() {
  return (
    <section id="research" className={page.page}>
      <h2 className={page.heading}>Research</h2>
      <PublicationList items={getTopPublications(3)} />
      <p><Link to="/research" className={page.link}>All research →</Link></p>
    </section>
  )
}
