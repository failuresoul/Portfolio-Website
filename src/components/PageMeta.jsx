import { getPage, NOT_FOUND_TITLE } from '../lib/pages'

// React moves these tags into <head>. The build writes the same tags into the HTML of each route for
// search engines and link previews; main.jsx removes those before the app starts.
export default function PageMeta({ path }) {
  const page = getPage(path)

  if (!page) {
    return (
      <>
        <title>{NOT_FOUND_TITLE}</title>
        <meta name="robots" content="noindex" />
      </>
    )
  }

  const url = __SITE_URL__ + page.path
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
    </>
  )
}
