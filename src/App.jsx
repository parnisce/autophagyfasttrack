import Header from './components/Header'
import Hero from './components/Hero'
import HeroIntro from './components/HeroIntro'
import TimelineTracker from './components/TimelineTracker'
import AppFeatures from './components/AppFeatures'
import AppPreview from './components/AppPreview'
import WhyUs from './components/WhyUs'
import FAQ from './components/FAQ'
import Blog from './components/Blog'
import DownloadCTA from './components/DownloadCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroIntro />
        <TimelineTracker />
        <AppFeatures />
        <AppPreview />
        <WhyUs />
        <FAQ />
        <Blog />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  )
}
