# Portfolio of Nurul Absar Shadik

Personal site with projects, research, experience and a CV: https://shadikwebsite.netlify.app

![Home page](docs/screenshot.webp)

## Stack

React 19, React Router 7, Vite 8, plain JavaScript and CSS Modules. Vitest and oxlint for checks, Netlify for hosting.

## Local development

You need Node.js 22.

```bash
npm install
npm run dev        # http://localhost:5173, design tokens at /styleguide
npm run lint
npm test
npm run build      # fetches data, lists missing facts, builds into dist/
npm run preview    # serves dist/
```

## How the content works

All text lives in `src/data/`. Components only render it.

| File | Content |
|---|---|
| `resume.json` | Introduction, about, education, skills, contact details, page descriptions and CV-only text |
| `projects.config.json` | Projects. GitHub adds the update date, language and README. The config wins |
| `publications.json` | Papers and shared tasks, grouped by `status` |
| `experience.json` | Club and leadership roles |
| `achievements.json` | Competition results and awards |
| `now.json` | Current work. The first item also appears at the top of the home page |
| `*.snapshot.json` | Saved GitHub and competitive programming data, used when a service cannot be reached |

For an unknown fact, write `TODO: what is missing`. The site hides it and every build lists it.

Some files are made on your own computer and committed, because they need a browser or an API that may block servers:

```bash
npm run cv:pdf                   # public/Nurul_Absar_Shadik_CV.pdf, after any change to the CV
npm run images                   # public/og.png and the Apple icon, after changing the name or introduction
npm run data -- --snapshot       # GitHub snapshot
npm run data:cp -- --snapshot    # competitive programming snapshot
```

## Environment variables

All are optional. For local use, copy `.env.example` to `.env`.

| Name | Where | Purpose |
|---|---|---|
| `GITHUB_TOKEN` | `.env`, Netlify | Raises the GitHub API limit from 60 to 5000 requests per hour. Read-only access to public repositories is enough. Only used by build scripts |
| `SITE_URL` | `.env`, Netlify | Address of the site for canonical links, link previews and the sitemap. Default: `https://shadikwebsite.netlify.app` |
| `NETLIFY_BUILD_HOOK` | GitHub repository secret | Lets the "Refresh data" workflow start a Netlify build |

## Deploy

Netlify builds every push to `main` with the settings in `netlify.toml`. To push without deploying, put `[skip netlify]`
in the first line of the last commit message.

First-time setup:

1. In Netlify, import the repository. The build settings come from `netlify.toml`.
2. Under Forms, enable form detection, then deploy again. The contact form needs it.
3. Optional: add `GITHUB_TOKEN` to the environment variables.
4. Optional: create a build hook in Netlify and save its URL in GitHub as the repository secret `NETLIFY_BUILD_HOOK`.
   The "Refresh data" workflow then rebuilds the site every week. It can also be started by hand in the Actions tab.

If you change the inline script in `index.html`, update its hash in `netlify.toml`. `npm test` shows the new one.
If you change the contact form fields, update both `index.html` and `src/components/ContactForm.jsx`.
