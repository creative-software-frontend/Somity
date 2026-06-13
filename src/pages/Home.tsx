import Hero from '../components/hero/Hero'
import Services from '../components/services/Services'
import About from '../components/about/About'
import Notice from '../components/notice/Notice'
import Contact from '../components/contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Notice />
      <Contact />
    </>
  )
}
