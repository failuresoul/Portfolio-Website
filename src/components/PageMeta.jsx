import resume from '../data/resume.json'

// React moves these tags into <head>. The static ones in index.html are removed in main.jsx.
export default function PageMeta({ title, description = resume.home.description }) {
  return (
    <>
      <title>{title ? `${title} | ${resume.name}` : `${resume.name} | Portfolio`}</title>
      <meta name="description" content={description} />
    </>
  )
}
