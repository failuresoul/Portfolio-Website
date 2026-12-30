import resume from '../data/resume.json'
import page from '../styles/page.module.css'
import styles from './Contact.module.css'
import ContactForm from './ContactForm'

const { title, intro, details } = resume.home.contact

export default function Contact() {
  return (
    <section id="contact" className={page.page}>
      <h2 className={page.heading}>{title}</h2>
      <p>{intro}</p>

      <div className={styles.columns}>
        <ContactForm email={resume.email} />

        <dl className={styles.details}>
          {details.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.href ? <a href={item.href} className={page.link}>{item.value}</a> : item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
