import { Link } from 'react-router-dom'
import InfoPage from './InfoPage'
import ContentSections from '../components/ContentSections'
import { pageMeta } from '../data/pageMeta'
import { howItWorksSchema } from '../data/schema'
import { howItWorksSections } from '../data/pagesContent'

export default function HowItWorksPage() {
  return (
    <InfoPage
      meta={pageMeta.howItWorks}
      schema={howItWorksSchema()}
      title="How Autophagy FastTrack Works"
      lead="From your first calculation to a completed fast: five simple steps, a four-stage timer and clear safety limits."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'How It Works' }]}
    >
      <ContentSections sections={howItWorksSections} />
      <div className="info-links">
        <Link to="/features">Features</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/fasting-schedule-generator">Fasting Schedule Generator</Link>
        <Link to="/blog">Blog</Link>
      </div>
    </InfoPage>
  )
}
