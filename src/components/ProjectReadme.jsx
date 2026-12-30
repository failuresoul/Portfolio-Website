import { lazy, Suspense, useEffect, useState } from 'react'
import { getReadme } from '../lib/github'
import page from '../styles/page.module.css'

// The markdown code and the README texts are large, so they load only on project pages
const Readme = lazy(() => import('./Readme'))

export default function ProjectReadme({ repo }) {
  const [markdown, setMarkdown] = useState(null)

  useEffect(() => {
    let current = true
    getReadme(repo).then((text) => current && setMarkdown(text))
    return () => {
      current = false
    }
  }, [repo])

  const loading = <p className={page.muted}>Loading README</p>

  return (
    <section className={page.section}>
      <h2 className={page.heading}>README</h2>
      {markdown ? (
        <Suspense fallback={loading}>
          <Readme markdown={markdown} repo={repo} />
        </Suspense>
      ) : (
        loading
      )}
    </section>
  )
}
