import About from '../components/About'
import ClubActivities from '../components/ClubActivities'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Hero from '../components/Hero'
import ProjectList from '../components/ProjectList'
import ScrollTop from '../components/ScrollTop'
import Skills from '../components/Skills'
import usePageTitle from '../usePageTitle'

export default function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <About />
      <Education />
      <Skills />
      <ProjectList />
      <ClubActivities />
      <Contact />
      <ScrollTop />
    </>
  )
}
