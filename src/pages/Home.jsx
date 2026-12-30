import About from '../components/About'
import ClubActivities from '../components/ClubActivities'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Hero from '../components/Hero'
import ScrollTop from '../components/ScrollTop'
import SelectedProjects from '../components/SelectedProjects'
import Skills from '../components/Skills'
import PageMeta from '../components/PageMeta'

export default function Home() {
  return (
    <>
      <PageMeta />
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
