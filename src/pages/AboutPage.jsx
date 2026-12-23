import { Link } from 'react-router-dom'
import InfoPage from './InfoPage'
import ContentSections from '../components/ContentSections'
import { pageMeta } from '../data/pageMeta'
import { aboutSchema } from '../data/schema'
import { aboutSections } from '../data/pagesContent'

export default function AboutPage() {
  return (
    <InfoPage
      meta={pageMeta.about}
      schema={aboutSchema()}
      title="About Autophagy FastTrack"
      lead="A fasting tracker built around autophagy: plan your fasts, follow a live timer and understand roughly when your cells may start their natural clean-up."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
    >
      <ContentSections sections={aboutSections} />
      <div className="info-links">
        <Link to="/features">Features</Link>
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact-us">Contact Us</Link>
      </div>
    </InfoPage>
  )
}
