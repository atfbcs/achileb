import Nav from '@/components/Nav'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import SectionHeader from '@/sections/SectionHeader'
import ProjectCard from '@/components/ProjectCard'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Footer from '@/components/Footer'
import { liveProjects } from '@/data/projects'

function App() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Nav />
      <main>
        <Hero />

        <Marquee />

        <section id="work" className="py-20 md:py-28">
          <SectionHeader
            title="Live products."
            description="Web and mobile products I build and maintain."
          />
          <div className="mx-auto max-w-6xl px-5 md:px-8 flex flex-col gap-6">
            {liveProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
