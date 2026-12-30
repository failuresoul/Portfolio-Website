import {
  FaEnvelope,
  FaWhatsapp,
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaLocationDot
} from 'react-icons/fa6'
import resume from '../data/resume.json'

const { title, subtitle, items, socialTitle, social } = resume.home.contact

const icons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  whatsapp: FaWhatsapp,
  email: FaEnvelope,
  location: FaLocationDot
}

const itemColors = {
  email: '#ea4335',
  whatsapp: '#25d366',
  linkedin: '#0a66c2',
  github: '#8b949e',
  location: '#06b6d4'
}

const socialColors = {
  facebook: '#1877f2',
  instagram: '#e4405f',
  linkedin: '#0a66c2',
  github: '#ffffff',
  whatsapp: '#25d366',
  email: '#ea4335'
}

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-header-top reveal-on-scroll">
          <h2 className="contact-section-big-title">{title}</h2>
          <p className="contact-section-sub">{subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-col">
            <div className="contact-info">
              {items.map(item => {
                const Icon = icons[item.id]
                return (
                  <div key={item.label} className="contact-item">
                    <div className="contact-icon" style={{ borderColor: `${itemColors[item.id]}40`, color: itemColors[item.id] }}>
                      <Icon />
                    </div>
                    <div className="contact-item-text">
                      <h4>{item.label}</h4>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.value}
                        </a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="contact-social-block">
              <p className="contact-social-heading">{socialTitle}</p>
              <div className="social-links">
                {social.map(s => {
                  const Icon = icons[s.id]
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label={s.label}
                      title={s.label}
                      style={{ '--hover-color': socialColors[s.id] }}
                    >
                      <Icon />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
