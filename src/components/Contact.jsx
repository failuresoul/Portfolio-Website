import {
  FaEnvelope,
  FaWhatsapp,
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaLocationDot
} from 'react-icons/fa6'

const contactItems = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'nurulabsarshadik65@gmail.com',
    href: 'mailto:nurulabsarshadik65@gmail.com',
    color: '#ea4335'
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+880 1746-109666',
    href: 'https://wa.me/8801746109666',
    color: '#25d366'
  },
  {
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    value: 'Nurul Absar Shadik',
    href: 'https://www.linkedin.com/in/nurul-absar-shadik-01143b373/',
    color: '#0a66c2'
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'failuresoul',
    href: 'https://github.com/failuresoul',
    color: '#8b949e'
  },
  {
    icon: FaLocationDot,
    label: 'Location',
    value: 'KUET, Khulna, Bangladesh',
    href: null,
    color: '#06b6d4'
  }
]

const socialLinks = [
  {
    icon: FaFacebookF,
    href: 'https://www.facebook.com/nurulabsar.shadik/',
    label: 'Facebook',
    color: '#1877f2'
  },
  {
    icon: FaInstagram,
    href: 'https://www.instagram.com/shadik_65/',
    label: 'Instagram',
    color: '#e4405f'
  },
  {
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/nurul-absar-shadik-01143b373/',
    label: 'LinkedIn',
    color: '#0a66c2'
  },
  {
    icon: FaGithub,
    href: 'https://github.com/failuresoul',
    label: 'GitHub',
    color: '#ffffff'
  },
  {
    icon: FaWhatsapp,
    href: 'https://wa.me/8801746109666',
    label: 'WhatsApp',
    color: '#25d366'
  },
  {
    icon: FaEnvelope,
    href: 'mailto:nurulabsarshadik65@gmail.com',
    label: 'Email',
    color: '#ea4335'
  }
]

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-header-top reveal-on-scroll">
          <h2 className="contact-section-big-title">Get In Touch</h2>
          <p className="contact-section-sub">
            Open to internships, AI/ML research, software collaborations, and competitive programming initiatives. Email is the easiest way to reach me.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-col">
            <div className="contact-info">
              {contactItems.map(item => (
                <div key={item.label} className="contact-item">
                  <div className="contact-icon" style={{ borderColor: `${item.color}40`, color: item.color }}>
                    <item.icon />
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
              ))}
            </div>

            <div className="contact-social-block">
              <p className="contact-social-heading">
                Connect on Social Networks:
              </p>
              <div className="social-links">
                {socialLinks.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={s.label}
                    title={s.label}
                    style={{ '--hover-color': s.color }}
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
