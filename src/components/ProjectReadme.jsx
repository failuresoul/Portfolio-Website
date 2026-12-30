import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getReadme } from '../lib/github'
import page from '../styles/page.module.css'
import styles from './Readme.module.css'

export default function ProjectReadme({ repo }) {
  const [html, setHtml] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    let current = true
    getReadme(repo).then((text) => current && setHtml(text))
    return () => {
      current = false
    }
  }, [repo])

  // Section links go through the router; plain ones would restore old scroll positions
  const onClick = (event) => {
    const hash = event.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#') || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    navigate(hash)
  }

  return (
    <section className={page.section}>
      <h2 className={page.heading}>README</h2>
      {html ? (
        // Safe: scripts/readme.mjs sanitizes the HTML at build time
        <div className={styles.readme} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className={page.muted}>Loading README</p>
      )}
    </section>
  )
}
