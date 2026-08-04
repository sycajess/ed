import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { FieldsOfInterest } from '../components/FieldsOfInterest'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'

export function HomePage() {
  return (
    <>
      <Hero />
      <Gallery seeAllTo="/portfolio" startDelay={1300} />
      <About />
      <FieldsOfInterest />
      <Contact />
    </>
  )
}
