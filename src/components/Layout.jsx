import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import useScrollReveal from '../useScrollReveal'
import Footer from './Footer'
import Header from './Header'
import styles from './Layout.module.css'

// Every first load has the key "default", so tell those apart by address. Otherwise opening /#contact
// would restore the position saved for / instead of scrolling to the section.
const scrollKey = ({ key, pathname, hash }) => (key === 'default' ? pathname + hash : key)

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const lastPathname = useRef(pathname)
  useScrollReveal(pathname)

  // After moving to another page, keyboard and screen reader users continue from its content
  useEffect(() => {
    if (lastPathname.current === pathname) return
    lastPathname.current = pathname
    mainRef.current.focus({ preventScroll: true })
  }, [pathname])

  // Move focus without changing the URL, so the router does not treat it as navigation
  const skipToContent = (event) => {
    event.preventDefault()
    mainRef.current.focus()
    mainRef.current.scrollIntoView()
  }

  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skipLink} onClick={skipToContent}>Skip to content</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </div>
  )
}
