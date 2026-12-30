// Title and description of every public page. Used by the app (PageMeta.jsx) and by vite.config.js,
// which writes them into the HTML of each route, so keep this file free of browser and Vite features.
import isFilled from '../data/isFilled.js'
import projects from '../data/projects.config.json' with { type: 'json' }
import resume from '../data/resume.json' with { type: 'json' }

const withName = (title) => `${title} | ${resume.name}`

export const PAGES = [
  { path: '/', title: `${resume.name} | Portfolio`, description: resume.pageDescriptions.home },
  { path: '/projects', title: withName('Projects'), description: resume.pageDescriptions.projects },
  { path: '/research', title: withName('Research'), description: resume.pageDescriptions.research },
  { path: '/resume', title: withName('Resume'), description: resume.pageDescriptions.resume },
  // Projects without a description yet are not shown on the site, see src/lib/projects.js
  ...projects
    .filter((project) => isFilled(project.oneLiner))
    .map((project) => ({
      path: `/projects/${project.slug}`,
      title: withName(project.title),
      description: project.oneLiner,
    })),
]

export const NOT_FOUND_TITLE = withName('Page not found')

export function getPage(path) {
  return PAGES.find((page) => page.path === path)
}
