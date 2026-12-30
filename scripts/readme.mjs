// Turns a GitHub README into safe HTML at build time, so visitors do not download a markdown parser.

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Markdown, { defaultUrlTransform } from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

const USER = 'failuresoul'
const BADGE_URL = /^https:\/\/(img\.shields\.io|badgen\.net|badge\.fury\.io)\/|\/badge\.svg(\?|$)/
// Emoji with their skin tone, joiner and variation characters, but not the text symbols © ® ™
const EMOJI = /(?![©®™])\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200D|\uFE0F/gu
const HEADING = /^h[1-6]$/

const HEADING_PREFIX = 'readme-'

// Relative image paths point to the raw file host, other relative links to the repo on GitHub
function createUrlTransform(repo) {
  return (url, key) => {
    if (url.startsWith('#')) return `#${HEADING_PREFIX}${url.slice(1)}`
    const base =
      key === 'src'
        ? `https://raw.githubusercontent.com/${USER}/${repo}/HEAD/`
        : `https://github.com/${USER}/${repo}/blob/HEAD/`
    const isRelative = !/^([a-z][a-z\d+.-]*:|\/\/)/i.test(url)
    // GitHub treats a leading slash as the root of the repo
    const absolute = isRelative ? new URL(url.replace(/^\/+/, ''), base).href : url
    return defaultUrlTransform(absolute) // drops javascript: and other unsafe protocols
  }
}

const isBadge = (node) => node.tagName === 'img' && BADGE_URL.test(node.properties.src ?? '')

function hasBadge(node) {
  return isBadge(node) || (node.children ?? []).some(hasBadge)
}

function hasOtherContent(node) {
  if (node.type === 'text') return node.value.trim() !== ''
  if (node.tagName === 'img') return !isBadge(node)
  return (node.children ?? []).some(hasOtherContent)
}

function withoutBadgeLines(node) {
  if (!node.children) return node
  const children = node.children.filter((child) => !hasBadge(child) || hasOtherContent(child))
  return { ...node, children: children.map(withoutBadgeLines) }
}

// Removes badge-only lines above the first section (the first h2)
function rehypeRemoveTopBadges() {
  return (tree) => {
    const firstSection = tree.children.findIndex((node) => node.tagName === 'h2')
    const end = firstSection === -1 ? tree.children.length : firstSection
    const top = withoutBadgeLines({ type: 'root', children: tree.children.slice(0, end) })
    tree.children = [...top.children, ...tree.children.slice(end)]
  }
}

// The site uses no emoji, so decorative ones in headings are removed.
// Must run after rehype-slug: GitHub builds heading links from the original text.
function rehypeRemoveHeadingEmoji() {
  const clean = (node) => {
    if (node.type === 'text') node.value = node.value.replace(EMOJI, '')
    node.children?.forEach(clean)
  }
  const walk = (node) => {
    if (HEADING.test(node.tagName)) {
      clean(node)
      const [first] = node.children
      if (first?.type === 'text') first.value = first.value.trimStart()
    } else node.children?.forEach(walk)
  }
  return walk
}

// Order matters: rehypeRaw parses HTML inside the markdown, then rehypeSanitize removes anything unsafe.
// Only our own plugins may run after it.
const rehypePlugins = [
  rehypeRaw,
  rehypeSanitize,
  rehypeRemoveTopBadges,
  [rehypeSlug, { prefix: HEADING_PREFIX }],
  rehypeRemoveHeadingEmoji,
]

const LOCAL_URL = /^https?:\/\/(localhost|127\.0\.0\.1)\b/

// README headings go below the page title (h1) and the "README" heading (h2)
const components = {
  // The Content-Security-Policy blocks style attributes, which markdown tables use for alignment
  th: ({ node: _node, style, ...props }) => createElement('th', { align: style?.textAlign, ...props }),
  td: ({ node: _node, style, ...props }) => createElement('td', { align: style?.textAlign, ...props }),
  h1: 'h3',
  h2: 'h4',
  h3: 'h5',
  h4: 'h6',
  h5: 'h6',
  img: ({ node: _node, alt = '', ...props }) => createElement('img', { alt, loading: 'lazy', ...props }),
  // Checkboxes of task lists
  input: ({ node: _node, ...props }) =>
    createElement('input', { 'aria-label': props.checked ? 'Done' : 'Not done', ...props }),
  // Wide code blocks and tables scroll sideways, so they must be reachable with the keyboard
  pre: ({ node: _node, ...props }) => createElement('pre', { tabIndex: 0, ...props }),
  table: ({ node: _node, ...props }) => createElement('table', { tabIndex: 0, ...props }),
  // Addresses of a local server mean nothing to visitors
  a: ({ node: _node, href, ...props }) =>
    LOCAL_URL.test(href) ? createElement('span', props) : createElement('a', { href, ...props }),
}

export function readmeToHtml(markdown, repo) {
  return renderToStaticMarkup(
    createElement(
      Markdown,
      { remarkPlugins: [remarkGfm], rehypePlugins, components, urlTransform: createUrlTransform(repo) },
      markdown
    )
  )
}
