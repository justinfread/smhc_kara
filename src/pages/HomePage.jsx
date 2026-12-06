import Banner from "../components/Banner/Banner"
import Telehealth from "../components/sections/Telehealth/Telehealth"
import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Services from "../components/sections/Services"
import Contact from "../components/sections/Contact"
import Reviews from "../components/sections/Reviews"
import BackToTop from "../components/ui/BackToTop/BackToTop"

export default function HomePage() {
  return (
    <>
      <Telehealth />
      <Banner /> 
      <Hero />
      <About />
      <Services />
      <Contact />
      <Reviews />
      <BackToTop />
    </>
  )
}