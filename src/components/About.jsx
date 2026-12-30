import { Fragment } from 'react'
import { SiCodechef, SiLeetcode } from 'react-icons/si'
import atcoderLogo from '../assets/atcoder_logo.png'
import { label as nowLabel, text as nowText } from '../data/now.json'
import resume from '../data/resume.json'
import RichText from './RichText'

const { title, headline, paragraphs, motto, tags, card, focus } = resume.home.about

const judgeIcons = {
  atcoder: (
    <img
      src={atcoderLogo}
      alt="AtCoder"
      className="domain-brand-icon atcoder-brand-logo"
      style={{
        width: '20px',
        height: '20px',
        objectFit: 'contain',
        borderRadius: '3px',
        background: '#ffffff',
        padding: '1px'
      }}
    />
  ),
  // Official Codeforces three-bar logo
  codeforces: (
    <svg
      className="domain-brand-icon"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '18px', height: '18px' }}
    >
      <rect x="1.5" y="9" width="5" height="13.5" rx="1.5" fill="#ffd21f" />
      <rect x="9.5" y="3" width="5" height="19.5" rx="1.5" fill="#2188ff" />
      <rect x="17.5" y="6" width="5" height="16.5" rx="1.5" fill="#f44336" />
    </svg>
  ),
  codechef: <SiCodechef className="domain-brand-icon" style={{ color: '#5b4638' }} />,
  leetcode: <SiLeetcode className="domain-brand-icon" style={{ color: '#ffa116' }} />
}

export default function About() {
  return (
    <section className="section about-section-academic" id="about">
      <div className="container">
        {/* Top Prominent Section Header */}
        <div className="about-header-top reveal-on-scroll">
          <h2 className="about-section-big-title">{title}</h2>
        </div>

        {/* Main Two-Column Layout: Narrative on Left, Identity Card on Right */}
        <div className="about-main-layout">
          {/* Left: Introduction & Narrative */}
          <div className="about-left-content reveal-left">
            <h2 className="about-headline">
              {headline[0]}<br />
              <span className="accent-highlight">{headline[1]}</span>
            </h2>

            <div className="about-text-paragraphs">
              {paragraphs.map((parts, i) => (
                <p key={i}><RichText parts={parts} strongClass="text-highlight" /></p>
              ))}
            </div>

            <div className="about-motto-box">
              <span className="motto-prefix">&gt; </span>
              <span className="motto-text">{motto}</span>
            </div>

            {/* Keyword Pills */}
            <div className="about-tags-row">
              {tags.map((tag) => <span key={tag} className="academic-tag">{tag}</span>)}
            </div>
          </div>

          {/* Right: Researcher Identity Card */}
          <div className="about-right-card-wrapper reveal-right">
            <div className="researcher-identity-card">
              <div className="card-ambient-glow" />

              {/* Card Header & Code Accents */}
              <div className="card-top-bar">
                <div className="card-dots">
                  <span className="card-dot" />
                  <span className="card-dot" />
                  <span className="card-dot" />
                </div>
              </div>

              <div className="card-name-block">
                <h3 className="card-author-name">{card.name}</h3>
                <div className="card-author-sub">
                  {card.details.map((detail, i) => (
                    <Fragment key={detail}>
                      {i > 0 && <span className="dot-divider">•</span>}
                      <span>{detail}</span>
                    </Fragment>
                  ))}
                </div>
              </div>

              <div className="card-divider-line" />

              <div className="card-domains-list">
                {card.judges.map((judge) => (
                  <a
                    key={judge.id}
                    href={judge.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="domain-item domain-link-item"
                  >
                    <span className="domain-item-left">
                      {judgeIcons[judge.id]}
                      <span className="domain-label">{judge.label}</span>
                    </span>
                    <span className="domain-link-arrow">↗</span>
                  </a>
                ))}
              </div>

              <div className="card-divider-line" />

              <div className="card-status-block">
                <div className="status-indicator">
                  <span className="live-status-dot" />
                  <span className="status-label">{nowLabel}</span>
                </div>
                <div className="status-target">{nowText}</div>
              </div>

              <div className="card-bottom-actions">
                {card.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-action-link"
                  >
                    {`${link.label} ↗`}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Research Focus Mini Section */}
        <div className="research-focus-section reveal-on-scroll">
          <div className="focus-header">
            <h3 className="focus-title">{focus.title}</h3>
            <p className="focus-subtitle">{focus.subtitle}</p>
          </div>

          <div className="focus-grid">
            {focus.items.map((item) => (
              <div key={item.num} className="focus-card">
                <div className="focus-card-top">
                  <span className="focus-num">{item.num}</span>
                  <span className="focus-accent-dot" />
                </div>
                <h4 className="focus-card-title">{item.title}</h4>
                <p className="focus-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
