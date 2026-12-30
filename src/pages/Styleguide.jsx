import Button from '../components/Button'
import useTheme from '../useTheme'
import styles from './Styleguide.module.css'

const colors = ['bg', 'surface', 'border', 'border-strong', 'text-muted', 'text', 'accent', 'accent-hover', 'on-accent']
const sizes = [48, 36, 28, 22, 18, 16, 14, 12]
const spaces = [1, 2, 3, 4, 6, 8, 12, 16, 24]

function Group({ title, children }) {
  return (
    <section className={styles.group}>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

function ThemePanel({ theme }) {
  return (
    <div data-theme={theme} className={styles.panel}>
      <h2>{theme === 'light' ? 'Light theme' : 'Dark theme'}</h2>

      <Group title="Colors">
        <ul className={styles.swatches}>
          {colors.map((name) => (
            <li key={name}>
              <span className={styles.swatch} style={{ background: `var(--color-${name})` }} />
              <code className={styles.label}>{name}</code>
            </li>
          ))}
        </ul>
      </Group>

      <Group title="Type">
        {sizes.map((size) => (
          <div key={size} className={styles.typeRow}>
            <code className={styles.label}>{size}</code>
            <span style={{ fontSize: `var(--size-${size})`, lineHeight: 'var(--leading-tight)' }}>Research notes</span>
          </div>
        ))}
        <p>Body text is Inter at 16px. It can hold <a href="#type">a link</a> and <strong>bold words</strong>.</p>
        <p className={styles.muted}>Muted text is for details that matter less.</p>
        <p className={styles.label}>JetBrains Mono, Sep 2026</p>
      </Group>

      <Group title="Buttons">
        <div className={styles.row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button disabled>Disabled</Button>
          <Button variant="secondary" href="#buttons">Link button</Button>
        </div>
      </Group>

      <Group title="Radius and shadow">
        <div className={styles.card}>Card surface</div>
      </Group>
    </div>
  )
}

export default function Styleguide() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className={`container ${styles.page}`}>
      <header className={styles.header}>
        <div>
          <h1>Styleguide</h1>
          <p className={styles.muted}>Development only. This page is using the {theme} theme.</p>
        </div>
        <Button variant="secondary" onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'dark' : 'light'}
        </Button>
      </header>

      <div className={styles.panels}>
        <ThemePanel theme="light" />
        <ThemePanel theme="dark" />
      </div>

      <Group title="Spacing">
        {spaces.map((step) => (
          <div key={step} className={styles.typeRow}>
            <code className={styles.label}>{step * 4}px</code>
            <span className={styles.bar} style={{ width: `var(--space-${step})` }} />
          </div>
        ))}
      </Group>
    </main>
  )
}
