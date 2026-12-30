import styles from './Button.module.css'

// Renders a link when href is given, otherwise a button.
export default function Button({ variant = 'primary', href, className = '', ...props }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`.trim()
  if (href) return <a href={href} className={classes} {...props} />
  return <button type="button" className={classes} {...props} />
}
