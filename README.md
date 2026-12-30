<h1 align="center">
  Nurul Absar Shadik — Personal Portfolio
</h1>

<p align="center">
  <strong>AI/ML Researcher · Full-Stack Developer · Competitive Programmer</strong><br/>
  CSE Student at KUET · Batch 22
</p>

<p align="center">
  <a href="https://github.com/failuresoul/Portfolio-Website"><img src="https://img.shields.io/badge/GitHub-Portfolio--Website-181717?style=flat-square&logo=github" alt="GitHub Repo"></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License">
  <img src="https://img.shields.io/badge/Status-Live-brightgreen?style=flat-square" alt="Status">
</p>

---

## ✨ Overview

A modern, high-performance personal portfolio built from the ground up with **React 19** and **Vite 8**. Every section is hand-crafted to tell the story of an aspiring AI/ML researcher and full-stack developer.

---

## 🖥️ Live Sections

| Section | Description |
|---|---|
| **Hero** | Name, short introduction, current work, links and photo |
| **About** | Short introduction, current work and competitive programming profiles |
| **Education** | Academic timeline at KUET |
| **Skills** | Skills grouped as text, each linked to the projects that use it, and a bar of my top languages |
| **Projects** | Project cards with tech stacks and GitHub links |
| **Experience** | Leadership, competitions and clubs in one list |
| **Contact** | Netlify form with validation, plus email and profile links |
| **Resume** | Full inline resume viewer with a dedicated page route |

---

## 🚀 Features

- **Dual Theme Engine** — Smooth light/dark toggle, persisted in `localStorage`
- **Scroll Reveal Animations** — `IntersectionObserver`-based animations: `reveal-on-scroll`, `reveal-left`, `reveal-right`, `reveal-scale`
- **Scroll-to-Top Button** — Appears on scroll, smooth UX
- **Fully Responsive** — Mobile-first layouts across all sections
- **SEO Ready** — Meta tags, OG tags, semantic HTML, and descriptive alt text

---

## 🛠️ Tech Stack

### Core

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI library |
| [Vite](https://vite.dev) | 8 | Build tool & dev server |
| [React Icons](https://react-icons.github.io/react-icons/) | 5 | Icon sets (Si, Fa6) |

### Dev & Tooling

| Tool | Purpose |
|---|---|
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Fast JS/JSX linter |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | React HMR via Babel/Oxc |

### Typography (Google Fonts)

- **Inter** — UI body text
- **Space Grotesk** — Headings and display text
- **JetBrains Mono** — Code accents and badges

---

## 📁 Project Structure

```
Portfolio/
├── public/
│   ├── _headers             # Netlify: long caching for hashed files
│   ├── _redirects           # Netlify: serve index.html for every route
│   └── favicon.svg
├── scripts/
│   ├── fetch-github.mjs     # Fetches GitHub data at build time
│   ├── fetch-cp.mjs         # Fetches competitive programming numbers
│   ├── build-cv.mjs         # Prints /resume to the CV PDF
│   └── list-todos.mjs       # Lists missing facts (TODO) in the data files
├── src/
│   ├── assets/              # Profile image, logos
│   ├── components/
│   │   ├── Layout.jsx       # Header, page content, footer
│   │   ├── Header.jsx       # Navigation, theme toggle, mobile menu
│   │   ├── Hero.jsx         # Name, introduction, links and photo
│   │   ├── About.jsx        # Introduction and profile links; Now.jsx lists current work
│   │   ├── Education.jsx    # Academic timeline
│   │   ├── Skills.jsx       # Skill groups; LanguageBar.jsx shows language shares
│   │   ├── Readme.jsx       # Renders a sanitized GitHub README
│   │   ├── ProjectCard.jsx  # One project; ProjectGrid lays the cards out
│   │   ├── Timeline.jsx     # Experience list
│   │   ├── Contact.jsx      # Contact details; ContactForm.jsx sends through Netlify Forms
│   │   ├── Footer.jsx
│   │   └── ScrollTop.jsx    # Scroll-to-top button
│   ├── data/                # All site content as JSON
│   ├── pages/               # Home, Projects, ProjectDetail, Research, Resume, NotFound
│   ├── App.jsx              # Routes
│   ├── index.css            # Full design system — tokens, animations, components
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── .oxlintrc.json
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/failuresoul/Portfolio-Website.git
cd Portfolio-Website

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is placed in the `dist/` folder, ready to deploy on Vercel, Netlify, or any static host.

### GitHub Data

```bash
npm run data                  # fetch repo data into src/data/github.generated.json
npm run data -- --snapshot    # also update the committed fallback
npm run data:cp               # the same for competitive programming numbers
```

This also runs before every build. If a service cannot be reached, the build uses `src/data/*.snapshot.json`.
Copy `.env.example` to `.env` and add a `GITHUB_TOKEN` to avoid the low rate limit.

### CV as PDF

```bash
npm run cv:pdf    # prints /resume to public/Nurul_Absar_Shadik_CV.pdf
```

Run it after changing the data and commit the PDF. Netlify does not run it.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 🎨 Design System

All global styles, CSS custom properties, and component styles live in `src/index.css`.

Key design tokens:

```css
/* Theme-aware via [data-theme] attribute */
--bg-primary       /* Page background */
--text-primary     /* Body text */
--accent-purple    /* Primary brand accent */
--gradient-hero    /* Hero gradient (purple → indigo → blue) */
--glass-bg         /* Glassmorphism card background */
```

The active theme is set by toggling `data-theme="dark"` or `data-theme="light"` on the `<html>` element, and is persisted via `localStorage` under the key `portfolio-theme`.

---

## 🧑‍💻 Featured Projects

| Project | Stack | Description |
|---|---|---|
| **JudgeMate** ⚖️ | Laravel 12, PHP, MySQL | Self-hosted competitive programming judge with async queue, role-based access, live scoreboards |
| **FitConnectPro** | Java, Android, JavaFX, SQLite | Gym management app for Android and desktop |
| **CampusHive** 🏫 | React, Node.js, Socket.io | Academic management platform with real-time quizzes, lab grading, and three role-based portals |
| **Churn Prediction** 🧠 | TensorFlow, Keras, Python | ANN-based customer churn prediction with dropout regularization on real banking data |
| **Niryo Robot** | Python, OpenCV, MediaPipe, pyniryo2 | Vision, gesture and voice control for the Niryo Ned robotic arm |
| **Tiny Computer** 💻 | Digital Logic, ALU | Miniature CPU built from NOT/AND/OR gates with Booth's multiplication algorithm |
| **GarmentGuard DB** | Oracle, PL/SQL, PHP | Compliance database for garment factories |
| **MuVi Rehab** | TypeScript, React, Python, FastAPI | EMG and webcam-based stroke rehabilitation research prototype |
| **LightReasoner** | Python, Jupyter | Quantization tests of Qwen2.5-Math-1.5B on GSM8K |

---

## 🤝 Connect

| Platform | Link |
|---|---|
| 🌐 GitHub | [@failuresoul](https://github.com/failuresoul) |
| 💼 LinkedIn | [Nurul Absar Shadik](https://www.linkedin.com/in/nurul-absar-shadik-01143b373/) |
| 📊 Kaggle | [@nurulabsarshadik](https://www.kaggle.com/nurulabsarshadik) |
| 🏆 Codeforces | [failure_soul](https://codeforces.com/profile/failure_soul) |
| 🟠 CodeChef | [failure_soul](https://www.codechef.com/users/failure_soul) |
| 🟡 LeetCode | [ajolbelai_absar](https://leetcode.com/u/ajolbelai_absar/) |
| 🔵 AtCoder | [failure_soul](https://atcoder.jp/users/failure_soul) |
| ✉️ Email | [nurulabsarshadik65@gmail.com](mailto:nurulabsarshadik65@gmail.com) |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <strong>Nurul Absar Shadik</strong> &nbsp;·&nbsp; KUET, Khulna, Bangladesh
</p>
