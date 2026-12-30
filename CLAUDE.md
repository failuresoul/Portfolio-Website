# CLAUDE.md — Portfolio redesign

Read this file fully before every task. It applies to every prompt in this project.

## What this project is
Personal portfolio of **Nurul Absar Shadik**, 3rd-year CSE undergraduate at KUET (Khulna University of Engineering & Technology), batch 2k22.
Live: https://shadikwebsite.netlify.app · GitHub: https://github.com/failuresoul · LinkedIn: https://www.linkedin.com/in/nurul-absar-shadik-01143b373/

Audience: professors (for research assistant / internship roles in ML and LLMs), recruiters, conference reviewers.
The site must look like a careful engineer made it by hand, not like an AI template.

## Stack
React 19 + Vite, plain JavaScript (no TypeScript migration), CSS Modules, react-router-dom, deployed on Netlify from the `main` branch.
Commands: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint` (oxlint), `npm test` (Vitest, once added).

## Target structure
```
scripts/            build-time scripts (fetch GitHub data, generate sitemap, CV PDF)
src/data/           ALL content lives here as JSON — components never hardcode content
  projects.config.json   curated projects + overrides
  publications.json      papers and shared tasks
  experience.json        leadership, competitions, clubs
  now.json               "Currently" items
  resume.json            CV data
  github.snapshot.json   committed fallback of GitHub data
  github.generated.json  fresh build output (gitignored)
src/styles/         tokens.css, base.css
src/components/     small reusable pieces (Card, Tag, Section, Icon links)
src/pages/          Home, Projects, ProjectDetail, Research, Resume, NotFound
```

## Design rules (strict)
- Neutral palette + ONE accent color. Light and dark themes both work.
- Fonts: Inter (or system-ui) for text; JetBrains Mono only for small labels and dates.
- No emoji anywhere in the UI. No gradient backgrounds, glow orbs, rotating rings, floating badges, typewriter effects, particle/constellation canvases, bracketed tags like `[ AI ]`, or vanity counters (“20+ projects”).
- Motion: only subtle fade/translate under 200ms, disabled when `prefers-reduced-motion`.
- Max content width 1080px. Generous whitespace. Sentence-case headings.
- Mobile first; must look right at 360px, 768px, 1366px.

## Writing rules (strict)
- Plain first person, short sentences, concrete facts (tool, number, result).
- Banned words: passionate, cutting-edge, leverage, seamless, robust, innovative, journey, delve, empower, harness, dynamic, state-of-the-art, specialize, spearhead, synergy.
- **Never invent facts** — no made-up metrics, dates, venues, ratings, job titles or co-authors. If a fact is missing, write `TODO: <what is needed>` in the data file and list it in your summary.
- Course projects are projects, not jobs. Don't give them job titles.
- Paper status must be honest: Published | Accepted | Under review | In preparation | Shared task.

## Security
- `GITHUB_TOKEN` is used only in Node build scripts. Never prefix it with `VITE_`, never import it in `src/`.
- No secrets committed. `.env` stays gitignored; keep `.env.example` updated.

## How to work on each task
1. Read the files the task touches. If anything is unclear, ask before coding.
2. Show a short plan (files to create/change/delete), then implement.
3. Keep changes scoped to the task. Don't refactor unrelated code.
4. Before finishing, run `npm run lint` and `npm run build` — both must pass. Fix what you broke.
5. End with: what changed (bullets), any TODOs left for me, how to check it in the browser, and a suggested commit message (Conventional Commits style, e.g. `feat(projects): ...`).

## Definition of done (every task)
- Build and lint pass, no console errors or warnings in the browser.
- Works in light and dark theme and on mobile width.
- No hardcoded content in components; no emoji; no banned words.
