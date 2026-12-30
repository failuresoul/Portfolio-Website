# Portfolio audit

Audited 2026-12-30 at commit `d6ad41e`, against the rules in [CLAUDE.md](CLAUDE.md). No code was changed.

How it was checked:

- Every file in `src/` and `public/`, plus `index.html`, `package.json` and `README.md`, was read.
- Dead and duplicate CSS was found by parsing `src/index.css` with PostCSS and comparing its class names with the JSX.
- `npm run lint` passes with 4 warnings. `vite build` passes.
- Not checked: the site was not opened in a browser, and external links were not requested. Items that need this are marked **verify**.

## Update after Shadik's answers

The sections below describe commit `d6ad41e`. Since then:

| Item | Status |
|---|---|
| B1 contact form | Removed, along with `@emailjs/browser` |
| B2, B3 project links | Fixed with the correct repos |
| Resume content | Moved to `src/data/resume.json` and rewritten from the GitHub repos |
| Project card banners, emoji and star counts | Removed |
| `src/assets/profile.jpg` | Replaced; now 97 KB |
| F1 FitConnectPro | Java for Android and desktop. The code uses SQLite; no Firebase was found in either repo |
| F2, F3, F4 counters | Confirmed by Shadik: 400+ problems, 20+ projects, 12+ languages. CLAUDE.md still bans counters, so remove them when Home is rebuilt |
| F5 skills | Next.js used, PyTorch being learned, TypeScript used in MuVi Rehab. Flutter and MongoDB still unconfirmed |
| F7 research | MuVi Rehab and LightReasoner added; one paper in preparation, not public |
| GarmentGuard | The old text said Laravel and MySQL; the repo uses Oracle, PL/SQL and PHP |
| Phone and address | Stay public |

## Summary

| Area | Finding |
|---|---|
| Contact form | Cannot send; all three EmailJS IDs are placeholders |
| Project links | 2 of 9 projects link to the GitHub profile, not a repo |
| Facts | FitConnectPro is described as two different projects; several other claims conflict |
| Routing | The resume has no URL, and the browser back button leaves the site |
| CSS | One 4,574-line file with about 350 dead lines and 30 selectors defined twice at top level |
| Unused files | 1 component, 1 stylesheet, 3 assets in `src/assets/`, 1 file in `public/` |
| Content | All of it is hardcoded in JSX; `src/data/` does not exist |

## 1. Unused files

### Never used: safe to delete

| File | Evidence |
|---|---|
| `src/components/Experience.jsx` | Not imported in `src/App.jsx:2-12`. Its text also gives job titles to course projects (lines 3, 10, 17, 24), which CLAUDE.md forbids. Do not reuse it as is. |
| `src/App.css` (184 lines) | Never imported. Vite starter CSS; the 7 variables it uses are not defined in `src/index.css`. |
| `src/assets/hero.png` | Never imported. Decorative stacked-layers graphic, not a photo. |
| `src/assets/react.svg` | Never imported. Vite starter file. |
| `src/assets/vite.svg` | Never imported. Vite starter file. |
| `public/icons.svg` | Never referenced, but still copied into every build. |

### Unused code inside live files

| Location | Unused item |
|---|---|
| `src/components/About.jsx:1` | Imports `SiKaggle` and `SiCodeforces` (lint warnings) |
| `src/components/Skills.jsx:11` | Import `SiOpenjdk` (lint warning) |
| `src/components/ClubActivities.jsx:38-42, 58` | `categoryColors` and `catColor` are computed but never applied (lint warning) |
| `src/components/ClubActivities.jsx:60` | `--club-color` is set but no CSS reads it |
| `src/components/Projects.jsx:10` and the other 8 entries | `featured: true` is on every project and never read |
| `src/components/Navbar.jsx:24-31` | The "not on home" branch cannot run, because the navbar is not rendered on the resume page (`src/App.jsx:61-81`) |

### Used, but the file needs work

| File | Problem |
|---|---|
| `src/assets/profile.jpg` | 817 KB, 800×800, shown at 350px or less. It is PNG data with a `.jpg` extension. Largest file in the build. |
| `src/assets/sgipc_logo.png` | 189 KB, 1024×1024, shown at 80px high or less. It is JPEG data with a `.png` extension. |
| `public/favicon.svg` | Purple-to-cyan gradient with the letter "N", while the navbar logo uses "S" (`src/components/Navbar.jsx:45`). |

## 2. Broken features

### High priority

| # | Location | Problem |
|---|---|---|
| B1 | `src/components/Contact.jsx:100-102` | EmailJS service, template and public key are `YOUR_...` placeholders. Every submission will fail and show "Failed — Try WhatsApp" (line 247). |
| B2 | `src/components/Projects.jsx:18` and `src/components/Resume.jsx:195` | The FitConnectPro "GitHub" link opens the profile page. |
| B3 | `src/components/Projects.jsx:58` and `src/components/Resume.jsx:270` | The Sylhet Association "GitHub" link opens the profile page. |
| B4 | `src/App.jsx:15, 61-81` | Pages are held in `useState`, not routes. The resume cannot be linked or refreshed, and browser back leaves the site. |

### Medium priority

| # | Location | Problem |
|---|---|---|
| B5 | `src/components/Navbar.jsx:41` | Clicking the logo on the home page does nothing: it sets `page` to the value it already has, so there is no scroll to top. |
| B6 | `src/components/Skills.jsx:267-276` | Skill names appear only on mouse hover. Keyboard and screen-reader users get no names, because the nodes have no text, label or focus. |
| B7 | `src/components/Skills.jsx:36-46`, `src/index.css:1907, 4238` | At 360px wide, some skill circles overlap (Java and Pandas are about 24px apart; circles are 34px). |
| B8 | `src/index.css:4320` | The print styles hide every home section, so printing the home page gives a near-blank sheet. |
| B9 | `src/components/Resume.jsx:1-20, 45` | "Download PDF" opens the print dialog and swaps the viewport on timers. There is no PDF file to download. |
| B10 | `src/index.css` | No `prefers-reduced-motion` rule, although many animations loop forever. |
| B11 | `src/components/Skills.jsx:183-231` | The canvas redraws on every frame, even when it is off screen. |

### Low priority

| # | Location | Problem |
|---|---|---|
| B12 | `src/components/Hero.jsx:4-11, 77` | "I am an" is fixed text, so it reads "I am an Full-Stack Developer", "an Niryo Robot Explorer", "an Generative AI Builder" and "an Competitive Programmer". |
| B13 | `src/index.css:1948` | The tooltip uses a `fadeIn` animation that is not defined. |
| B14 | `src/index.css:2038, 3627` | Card `transition` rules override the scroll-reveal transition and its `delay-*` classes, so project and club cards do not stagger. |
| B15 | `src/index.css:2041` | `group: true` is not a CSS property. |
| B16 | `src/components/Navbar.jsx:76-80` | The menu button has no `aria-expanded`. |
| B17 | `src/App.jsx:17` | The theme defaults to dark and ignores the visitor's system setting. |
| B18 | `index.html:9-10` | No `og:image`, `og:url` or canonical link, so shared links have no preview image. |
| B19 | `README.md:230` | Links to a `LICENSE` file that does not exist. |
| B20 | `README.md:1-15` | Shows a "Live" badge but never gives the live URL. |

### Setup gaps against CLAUDE.md

| Location | Gap |
|---|---|
| `.gitignore` | `.env` is **not** ignored, although CLAUDE.md says it is. Fix this before creating any token. `src/data/github.generated.json` also needs an entry. |
| `package.json` | No `react-router-dom`, no Vitest and no `test` script. `.env.example` is also missing. |
| `public/` | No `_redirects` file, and no `netlify.toml` in the root. Netlify needs one of them, or `/resume` will return 404 on refresh once routes exist. |

## 3. Conflicting or unsupported facts

These need an answer from Shadik. Until then, the data files should say `TODO`.

| # | Conflict | Where |
|---|---|---|
| F1 | FitConnectPro is a Python, React and ML platform in one place, and a Java, Android and Firebase app in another. | `src/components/Projects.jsx:15-16` and `README.md:204` vs `src/components/Resume.jsx:193-201` |
| F2 | "20+ Projects", but only 9 are listed. | `src/components/Hero.jsx:116` vs `src/components/Projects.jsx:1-92` |
| F3 | "400+ problems solved" has no source. | `src/components/Hero.jsx:112`, `src/components/About.jsx:61` |
| F4 | "8+ Languages", but the resume lists 7, including HTML, CSS and SQL. | `src/components/Hero.jsx:120` vs `src/components/Resume.jsx:150` |
| F5 | PyTorch, Next.js, TypeScript, Flutter, MongoDB, Tailwind and C are shown as skills but are not on the resume. | `src/components/Skills.jsx:36-71` vs `src/components/Resume.jsx:149-166` |
| F6 | The research focus cards list broad topics (diffusion models, RAG, instruction-tuning) with no paper, project or result behind them. | `src/components/About.jsx:4-35` |
| F7 | "AI/ML Researcher" is used as a title, but no research output appears on the site. | `src/components/Hero.jsx:5, 85, 142`, `index.html:10` |
| F8 | "Strong validation accuracy" gives no number; "production-grade" and "reliable precision" have no evidence. | `src/components/Resume.jsx:82, 230, 245` |
| F9 | Achievements have no date, organizer details or link. | `src/components/Resume.jsx:315-316` |
| F10 | GitHub star counts are typed by hand. | `src/components/Projects.jsx:7, 17, 27` and the other 6 entries |

**Privacy decision:** the phone number is public at `src/components/Contact.jsx:24-25, 78`, `src/components/Footer.jsx:72` and `src/components/Resume.jsx:68`. The residence hall is at `src/components/Resume.jsx:70`. Consider keeping only email and city.

## 4. Template-looking patterns

### Visual effects

| Pattern | Markup | CSS |
|---|---|---|
| Typewriter role text | `src/components/Hero.jsx:4-45, 75-82` | `src/index.css:607-667` |
| Glow orbs | `src/components/Hero.jsx:50-51` | `src/index.css:413-447` |
| Rotating rings and photo glow | `src/components/Hero.jsx:129-131` | `src/index.css:844-906` |
| Floating badges | `src/components/Hero.jsx:139-161` | `src/index.css:908-1003` |
| Animated name and underline | `src/components/Hero.jsx:64-72` | `src/index.css:508-603` |
| Vanity counters | `src/components/Hero.jsx:110-123` | `src/index.css:801-829` |
| Constellation canvas (28 nodes, 64 lines, 75 stars) | `src/components/Skills.jsx:34-301` | `src/index.css:1868-1998` |
| Pulsing status dots | `src/components/Hero.jsx:58`, `src/components/Navbar.jsx:46`, `src/components/Footer.jsx:19`, `src/components/About.jsx:184`, `src/components/Resume.jsx:38` | `src/index.css:478, 1450, 2884` |
| Card glow and fake window dots | `src/components/About.jsx:83-92` | `src/index.css:1275-1320` |
| Gradient text | `src/components/Hero.jsx:84, 112-120` | `src/index.css:162, 677, 818` |
| Gradient project banners with bobbing emoji | `src/components/Projects.jsx:94-106` and each `gradient` field | `src/index.css:2050` |
| Gradient accent lines on cards | `src/components/ClubActivities.jsx:62`, `src/components/Education.jsx:58` | `src/index.css:1726, 2343` |
| Gradient submit button | `src/components/Contact.jsx:234-240` | `src/index.css:2617` |
| Noise overlay on the whole page | none | `src/index.css:92` |
| Slow scroll reveals (0.8s; the limit is 200ms) | `src/App.jsx:33-57` | `src/index.css:1059-1130` |

### Text patterns

| Pattern | Location |
|---|---|
| Bracketed tags such as `[ AI / ML ]` | `src/components/About.jsx:72-76` |
| Numbered cards, 01 to 06 | `src/components/About.jsx:4-35, 231` |
| Slogans: "one idea at a time", "Build. Research. Experiment. Learn. Repeat." | `src/components/About.jsx:51-52, 67` |
| "Available for Research & Opportunities" pill | `src/components/Hero.jsx:57-60` |
| "John Doe" placeholder | `src/components/Contact.jsx:199` |
| Same introduction repeated 4 times | `src/components/Hero.jsx:85, 89, 93-99`, `src/components/About.jsx:57` |
| Same social links repeated | `src/components/About.jsx:190-215`, `src/components/Contact.jsx:13-88`, `src/components/Footer.jsx:30-89` |
| Title Case headings | `src/components/About.jsx:43`, `src/components/Projects.jsx:136`, `src/components/Contact.jsx:138, 192`, `src/components/ClubActivities.jsx:50` |

### Emoji in the UI

| File | Lines |
|---|---|
| `src/components/Navbar.jsx` | 70 |
| `src/components/Hero.jsx` | 94-98, 106, 140, 148, 156 |
| `src/components/Education.jsx` | 63, 68, 72 |
| `src/components/Projects.jsx` | 4, 14, 24, 34, 44, 54, 64, 74, 84, 123 |
| `src/components/ClubActivities.jsx` | 79, 84 |
| `src/components/Contact.jsx` | 245 |
| `src/components/Experience.jsx` (unused) | 58 |

`README.md` also has emoji in most headings and tables. That is not UI, but it has the same look.

### Banned words

| Location | Words |
|---|---|
| `index.html:7` | passionate, specializing |
| `src/components/About.jsx:57` | specialize, robust |
| `src/components/Education.jsx:40` | journey |
| `src/components/Projects.jsx:45` | dynamic |
| `src/components/ClubActivities.jsx:52` | innovation (a form of "innovative") |
| `src/components/Experience.jsx:43, 46` (unused) | journey |
| `README.md:22` | dynamic |

`dynamic programming` at `src/components/Experience.jsx:34` is an algorithm name, so it is not a violation.

### Other design rule violations

| Location | Problem |
|---|---|
| `index.html:13` | Loads Space Grotesk, which is not an allowed font |
| `src/index.css:9-12` | Four accent colors; the rule is one |
| `src/index.css:129` | Content width is 1200px; the maximum is 1080px |

## 5. Hardcoded content to move to `src/data/`

| Source | Content | Target file |
|---|---|---|
| `src/components/Projects.jsx:1-92` | 9 projects | `projects.config.json` (drop `emoji`, `gradient`, `stars`, `featured`) |
| `src/components/Projects.jsx:7` and other `stars` fields | Star counts | `github.snapshot.json`, `github.generated.json` |
| `src/components/ClubActivities.jsx:5-36` | 3 club roles | `experience.json` |
| `src/components/Resume.jsx:314-318` | Competition results and ratings | `experience.json`, also used by `resume.json` |
| `src/components/Education.jsx:3-31` | 3 education entries | `resume.json` |
| `src/components/Resume.jsx:61-382` | Whole CV | `resume.json`; reuse project and club data where possible |
| `src/components/Skills.jsx:34-72` | 28 skills | `resume.json`, as grouped lists; drop positions, colors and connections (lines 76-150) |
| `src/components/About.jsx:187` | "Currently Exploring" | `now.json` |
| `src/components/About.jsx:4-35` | Research topics | `publications.json` only for real papers or shared tasks; drop the rest |
| `src/components/Contact.jsx:13-88`, `src/components/Footer.jsx:30-89`, `src/components/About.jsx:107-215`, `src/components/Resume.jsx:63-101` | Contact and profile links, repeated in 4 files | One list in `resume.json` |
| `src/components/Hero.jsx:4-11, 57-123`, `src/components/About.jsx:50-77` | Introduction | One short rewritten bio in `resume.json` |
| `src/components/Navbar.jsx:3-11`, `src/components/Footer.jsx:92-103` | Navigation links, listed twice | One shared list, replaced when routes are added |

There is no source material in the repo for `publications.json`.

## 6. CSS

### Size

| Measure | `src/index.css` | `src/App.css` |
|---|---|---|
| Lines | 4,574 | 184 (never loaded) |
| Rules, excluding keyframes | 585 | not measured |
| `!important` | 102, mostly print rules from line 4317 | 0 |
| Built size | 61.6 KB (11.4 KB gzipped) | 0 |

The file uses 10 different `max-width` breakpoints and has 27 declarations containing gradients.

### Dead selectors

Rules that can never match cover 306 lines. Unused keyframes add 48 more.

| Lines in `src/index.css` | Dead selectors |
|---|---|
| 139-173, 2181-2288 | `.section-tag`, `.section-title`, `.section-subtitle`, `.experience-*` (used only by the unused `Experience.jsx`) |
| 175, 185 | `.gradient-text`, `.grid-bg` |
| 1120-1130 | `.delay-4`, `.delay-5`, `.delay-6` |
| 1322, 1425, 1576 | `.card-code-badge`, `.domain-tag`, `.focus-tag` |
| 1989 | `.node-next`, `.node-express` |
| 2081 | `.project-stars` |
| 3232, 3265 | `.hero-tags`, `.about-grid` |
| 3274-3288, 3428 | `.resume-body`, `.resume-main`, `.resume-top-inner`, `.resume-contact-chips`, `.resume-container` |
| 3326, 4000, 4004 | `.skills-grid`, `.skills-tabs` |
| 3338-3366 | `.animated-bg` and `@keyframes drift` |
| 3371 | `.section-divider` |
| 3380-3415 | `.cert-grid`, `.cert-card`, `.cert-icon`, `.cert-title`, `.cert-org` |
| 3496 | `.edu-dot-icon` |
| 3648-3666, 3731 | `.club-card-top`, `.club-icon-wrap`, `.club-icon`, `.sidebar-edu-badge` |
| 3789, 3995 | `.about-researcher-card`, `.about-cards-row` |
| 567, 1034, 1046 | Keyframes `nameFloatIn`, `fadeInLeft`, `scaleUp` |

Unused variables: `--bg-card-hover` and `--shadow-glow`, set in both themes (`src/index.css:4-49`).

### Duplicated selectors

| What | First copy | Second copy |
|---|---|---|
| Education section, 18 selectors | `src/index.css:1612-1837` | `src/index.css:3434-3604` |
| Club section, 12 selectors | `src/index.css:2290-2469` | `src/index.css:3606-3728` |
| Tablet (900px) block, 9 selectors | `src/index.css:3221` | `src/index.css:3795` |
| Phone (480px) `.hero-stat-num`, `.hero-focus-chips` | `src/index.css:4084, 4088` | `src/index.css:4112, 4108` |
| Print rules for `.cv-section`, `.cv-section-heading`, `.cv-rule`, `.cv-entry`, `.cv-bullets` | `src/index.css:4422-4511` | `src/index.css:4540-4572` |
| `.cv-paper` max-width | `src/index.css:3053` | `src/index.css:4313` |
| Six `.*-section-big-title` rules with near-identical styles | `src/index.css:1145, 1625, 1854, 2012, 2303, 2482` | also 3447 |

Deleting the first Education or Club copy would change how the page looks, because properties missing from the second copy still apply. Replace these styles during the rebuild instead of merging them.

## 7. Old components to new structure

| Old | New | Action |
|---|---|---|
| `src/App.jsx` | Router and shared layout | Rebuild; keep the theme toggle logic |
| `src/components/Navbar.jsx` | `src/components/` navbar | Rebuild with router links |
| `src/components/Hero.jsx` | `src/pages/Home` introduction | Rebuild; keep only the photo, name, bio and links |
| `src/components/About.jsx` | `src/pages/Home` bio and "Currently" list; `src/pages/Research` | Rewrite; drop the identity card and topic cards |
| `src/components/Education.jsx` | `src/pages/Resume` | Move data; drop the timeline styling |
| `src/components/Skills.jsx` | `src/pages/Resume` skill lists | Delete the canvas; use text |
| `src/components/Projects.jsx` | `src/pages/Projects`, `src/pages/ProjectDetail`, selected items on Home | Rebuild with `Card` and `Tag` |
| `src/components/ClubActivities.jsx` | `src/pages/Resume`, short list on Home | Rebuild from `experience.json` |
| `src/components/Experience.jsx` | none | Delete |
| `src/components/Contact.jsx` | Icon links in the footer and on Home | Delete the form if email links are enough |
| `src/components/Footer.jsx` | `src/components/` footer | Simplify; one set of links |
| `src/components/Resume.jsx` | `src/pages/Resume` and a PDF script in `scripts/` | Rebuild from `resume.json` |
| `src/components/ScrollTop.jsx` | none | Delete; pages will be shorter |
| `src/index.css`, `src/App.css` | `src/styles/tokens.css`, `src/styles/base.css`, CSS Modules | Replace |
| none | `src/pages/NotFound` | New |
| none | `Card`, `Tag`, `Section`, icon links in `src/components/` | New |

**Contact form decision:** the target structure in `CLAUDE.md` has no contact page. The recommendation is to remove the form and the `@emailjs/browser` dependency (`package.json`) and use a plain email link.

## 8. Ordered fix list

1. **Protect secrets.** Add `.env` and `src/data/github.generated.json` to `.gitignore`, and add `.env.example`.
2. **Settle the facts.** Answer F1 to F10 in section 3, supply the missing repo links (B2, B3), and decide on the phone number and address.
3. **Fix what visitors hit today.** Replace the form in `src/components/Contact.jsx` with an email link (B1), and remove the two wrong "GitHub" links in `src/components/Projects.jsx` and `src/components/Resume.jsx`.
4. **Delete unused files.** Remove the six files in section 1 and the unused imports in `About.jsx`, `Skills.jsx` and `ClubActivities.jsx`. Lint should then show no warnings.
5. **Create the data files.** Move content from section 5 into `src/data/*.json`, rewriting it to remove banned words and unsupported claims.
6. **Set up styles.** Create `src/styles/tokens.css` and `src/styles/base.css` with one accent, two allowed fonts, a 1080px width and reduced-motion support. Drop Space Grotesk from `index.html`.
7. **Add routing.** Add `react-router-dom` in `package.json`, a shared layout in `src/App.jsx`, a NotFound page and `public/_redirects`. This fixes B4 and B5.
8. **Build the shared pieces.** Create `Card`, `Tag`, `Section` and icon links in `src/components/`, then rebuild `Navbar.jsx` and `Footer.jsx`.
9. **Rebuild Home.** Replace `Hero.jsx` and `About.jsx`. Compress `src/assets/profile.jpg`.
10. **Rebuild Projects and ProjectDetail.** Replace `Projects.jsx`, and add the GitHub data script in `scripts/` with a committed snapshot.
11. **Build Research.** Use only real entries in `src/data/publications.json`, each with an honest status.
12. **Rebuild Resume.** Replace `Resume.jsx`, `Education.jsx`, `Skills.jsx` and `ClubActivities.jsx`, and generate a real PDF (B9).
13. **Remove the old CSS.** Delete `src/index.css` once no component uses it.
14. **Finish metadata and docs.** Update `index.html` (description, `og:image`, canonical link), `public/favicon.svg` and `README.md`; add a `LICENSE` file or remove the link to it.
15. **Test.** Add Vitest to `package.json`, then check every page in both themes at 360px, 768px and 1366px, and click every external link (**verify**).
