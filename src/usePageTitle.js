import { useEffect } from 'react'
import resume from './data/resume.json'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${resume.name}` : `${resume.name} | Portfolio`
  }, [title])
}
