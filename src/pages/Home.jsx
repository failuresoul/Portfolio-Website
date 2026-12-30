import Achievements from '../components/Achievements'
import About from '../components/About'
import CompetitiveProgramming from '../components/CompetitiveProgramming'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Hero from '../components/Hero'
import ScrollTop from '../components/ScrollTop'
import SelectedProjects from '../components/SelectedProjects'
import SelectedResearch from '../components/SelectedResearch'
import Skills from '../components/Skills'
import Timeline from '../components/Timeline'
import PageMeta from '../components/PageMeta'

export default function Home() {
  return (
    <>
      <PageMeta path="/" />
      <Hero />
      <About />
      <Education />
      <Skills />
      <SelectedResearch />
      <SelectedProjects />
      <Timeline />
      <Achievements />
      <CompetitiveProgramming />
      <Contact />
      <ScrollTop />
    </>
  )
}
