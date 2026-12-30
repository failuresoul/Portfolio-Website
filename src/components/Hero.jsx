import { Fragment, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import profileImg from '../assets/profile.jpg'
import resume from '../data/resume.json'
import RichText from './RichText'

const { hero } = resume.home
const { roles } = hero

// Entrance delay of each word in the name
const nameDelays = [['0.15s', '0.28s'], ['0.42s']]

export default function Hero() {
  // Dynamic typing effect for roles
  const [roleIndex, setRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)

  useEffect(() => {
    const targetRole = roles[roleIndex]

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(targetRole.substring(0, currentText.length + 1))
        setTypingSpeed(80)

        if (currentText === targetRole) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setCurrentText(targetRole.substring(0, currentText.length - 1))
        setTypingSpeed(40)

        if (currentText === '') {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
          setTypingSpeed(300)
        }
      }
    }

    const timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, roleIndex, typingSpeed])

  return (
    <section className="hero" id="hero">
      {/* Subtle Background Glow Orbs */}
      <div className="hero-orb-1" />
      <div className="hero-orb-2" />

      <div className="container">
        <div className="hero-inner">
          {/* Left Content */}
          <div className="hero-content-left">
            <div className="hero-badge">
              <span className="dot" />
              {hero.status}
            </div>

            <h1 className="hero-title">
              <span className="hero-greeting">{hero.greeting}</span><br />
              <span className="hero-name-animated">
                {hero.nameLines.map((words, line) => (
                  <span key={line} className={`name-line-${line + 1}`}>
                    {words.map((word, i) => (
                      <Fragment key={word}>
                        {i > 0 && ' '}
                        <span className="name-word" style={{ animationDelay: nameDelays[line][i] }}>{word}</span>
                      </Fragment>
                    ))}
                  </span>
                ))}
              </span>
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="hero-dynamic-role-box">
              <span className="role-prefix">{hero.rolePrefix}</span>
              <span className="role-typed-wrap">
                <span className="role-typed-text">{currentText}</span>
                <span className="typing-cursor">|</span>
              </span>
            </div>

            <div className="hero-headline">
              <strong>{hero.headline}</strong>
            </div>

            <p className="hero-subtitle">
              <RichText parts={hero.subtitle} />
            </p>

            {/* AI Research Focus Chips */}
            <div className="hero-focus-chips">
              {hero.focus.map((item) => <span key={item} className="focus-chip">{item}</span>)}
            </div>

            <div className="hero-actions">
              <Link to="/#projects" className="btn-primary">
                {hero.projectsButton}
              </Link>
              <Link to="/resume" className="btn-secondary">
                {hero.resumeButton}
              </Link>
            </div>

            <div className="hero-stats">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <div className="hero-stat-num">{stat.value}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Profile Image with interactive floating badges */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-glow" />
              <div className="hero-image-ring" />
              <div className="hero-image-ring-2" />
              <img
                src={profileImg}
                alt={hero.imageAlt}
                className="hero-img"
              />

              {/* Floating badges on both sides */}
              {hero.badges.map((badge, i) => (
                <div key={badge.title} className={`hero-floating-badge hero-floating-badge-${i + 1}`}>
                  <span className="floating-icon">{badge.icon}</span>
                  <div>
                    <div className="badge-title">{badge.title}</div>
                    <div className="badge-subtitle">{badge.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
