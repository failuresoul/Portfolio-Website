import Markdown from 'react-markdown'
import { Link } from 'react-router-dom'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import {
  createUrlTransform,
  HEADING_PREFIX,
  rehypeRemoveHeadingEmoji,
  rehypeRemoveTopBadges,
} from '../lib/readme'
import styles from './Readme.module.css'

// Order matters: rehypeRaw parses HTML inside the markdown, then rehypeSanitize removes anything unsafe.
// Only our own plugins may run after it.
const rehypePlugins = [
  rehypeRaw,
  rehypeSanitize,
  rehypeRemoveTopBadges,
  [rehypeSlug, { prefix: HEADING_PREFIX }],
  rehypeRemoveHeadingEmoji,
]

// README headings go below the page title (h1) and the "README" heading (h2)
const components = {
  h1: 'h3',
  h2: 'h4',
  h3: 'h5',
  h4: 'h6',
  h5: 'h6',
  // Section links go through the router; plain ones would restore old scroll positions
  a: ({ node: _node, href, ...props }) =>
    href?.startsWith('#') ? <Link to={href} {...props} /> : <a href={href} {...props} />,
  img: ({ node: _node, alt = '', ...props }) => <img alt={alt} loading="lazy" {...props} />,
}

export default function Readme({ markdown, repo }) {
  return (
    <div className={styles.readme}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={rehypePlugins}
        components={components}
        urlTransform={createUrlTransform(repo)}
      >
        {markdown}
      </Markdown>
    </div>
  )
}
