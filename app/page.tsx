import { Hero } from '@/components/sections/Hero'
import { Intro } from '@/components/sections/Intro'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Education } from '@/components/sections/Education'
import { Blog } from '@/components/sections/Blog'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Blog />
      <Contact />
    </>
  )
}
