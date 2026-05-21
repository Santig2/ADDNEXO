import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Features from '../components/Features'
import Problems from '../components/Problems'
import HowItWorks from '../components/HowItWorks'
import Benefits from '../components/Benefits'
import AppShowcase from '../components/AppShowcase'
import CTABanner from '../components/CTABanner'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

function Home() {
  return (
    <div id="page-wrapper">
      <SEO titleKey="seo.homeTitle" descriptionKey="seo.homeDesc" />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Problems />
        <HowItWorks />
        <Benefits />
        <AppShowcase />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}

export default Home
