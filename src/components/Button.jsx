import { Link } from 'react-router-dom'
import styles from './Button.module.css'

// Renders a router link when `to` is given, a plain link for `href`, otherwise a button.
export default function Button({ variant = 'primary', to, href, className = '', ...props }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`.trim()
  if (to) return <Link to={to} className={classes} {...props} />
  if (href) return <a href={href} className={classes} {...props} />
  return <button type="button" className={classes} {...props} />
}
