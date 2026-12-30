import { useEffect, useRef, useState } from 'react'
import { FaBars, FaMoon, FaSun, FaXmark } from 'react-icons/fa6'
import { Link, NavLink, useLocation } from 'react-router-dom'
import resume from '../data/resume.json'
import useTheme from '../useTheme'
import styles from './Header.module.css'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { key } = useLocation()
  // Remembers where the menu was opened, so any navigation closes it
  const [openedAt, setOpenedAt] = useState(null)
  const menuOpen = openedAt === key
  const menuButton = useRef(null)
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpenedAt(null)
      menuButton.current.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Tabbing past the header closes the menu so it does not cover the focused element
  const onBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenedAt(null)
  }

  return (
    <header className={styles.header} onBlur={onBlur}>
      <div className={styles.inner}>
        <Link to="/" className={styles.name}>{resume.name}</Link>

        <button
          ref={menuButton}
          type="button"
          className={`${styles.iconButton} ${styles.menuButton}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setOpenedAt(menuOpen ? null : key)}
        >
          {menuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        <nav id="site-nav" aria-label="Main" className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/research">Research</NavLink>
          <NavLink to="/resume">Resume</NavLink>
          <Link to="/#contact">Contact</Link>
        </nav>

        <button
          type="button"
          className={styles.iconButton}
          aria-label={`Switch to ${nextTheme} theme`}
          title={`Switch to ${nextTheme} theme`}
          onClick={toggleTheme}
        >
          {theme === 'light' ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
