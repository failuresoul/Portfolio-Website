import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope
} from 'react-icons/fa6'
import resume from '../data/resume.json'

const { tagline, social, copyright, credit } = resume.home.footer

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  email: FaEnvelope
}

export default function Footer({ onViewResume }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#hero" className="navbar-brand-badge" aria-label="Home">
              <div className="brand-logo-icon">
                <span className="brand-icon-letter">S</span>
                <span className="brand-pulse-dot" />
              </div>
              <span className="brand-name-text">
                Shadik<span className="brand-dot">.</span>
              </span>
            </a>
            <p className="footer-tagline">{tagline}</p>
          </div>

          <div className="footer-social-strip">
            {social.map((link) => {
              const Icon = icons[link.id]
              const newTab = link.id !== 'email'
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={newTab ? '_blank' : undefined}
                  rel={newTab ? 'noopener noreferrer' : undefined}
                  className="footer-social-btn"
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon />
                </a>
              )
            })}
          </div>

          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#clubs">Clubs</a>
            <button
              onClick={onViewResume}
              className="footer-resume-link"
            >
              Resume ↗
            </button>
          </div>
        </div>

        <div className="footer-bottom-line">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {copyright}
          </p>
          <p className="footer-credit">{credit}</p>
        </div>
      </div>
    </footer>
  )
}
