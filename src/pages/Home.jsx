import About from '../components/About'
import ClubActivities from '../components/ClubActivities'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Hero from '../components/Hero'
import ScrollTop from '../components/ScrollTop'
import SelectedProjects from '../components/SelectedProjects'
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
      <SelectedProjects />
      <ClubActivities />
      <Contact />
      <ScrollTop />
    </>
  )
}
