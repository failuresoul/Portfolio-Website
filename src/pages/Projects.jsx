import ProjectList from '../components/ProjectList'
import usePageTitle from '../usePageTitle'

export default function Projects() {
  usePageTitle('Projects')
  return <ProjectList heading="h1" />
}
