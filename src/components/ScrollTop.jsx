import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'
import styles from './ScrollTop.module.css'

const SHOW_AFTER_PX = 400

export default function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button type="button" className={styles.button} aria-label="Back to top" onClick={() => window.scrollTo(0, 0)}>
      <FaArrowUp aria-hidden="true" />
    </button>
  )
}
