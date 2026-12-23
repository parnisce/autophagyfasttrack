import { Link } from 'react-router-dom'
import InfoPage from './InfoPage'
import AppFeatures from '../components/AppFeatures'
import ContentSections from '../components/ContentSections'
import { pageMeta } from '../data/pageMeta'
import { featuresSchema } from '../data/schema'
import { featuresExtraSections } from '../data/pagesContent'

export default function FeaturesPage() {
  return (
    <InfoPage
      meta={pageMeta.features}
      schema={featuresSchema()}
      title="Autophagy FastTrack Features"
      lead="Everything in the app, from the live fasting timer and autophagy calculator to schedules, tracking, reminders and Sarah, your AI fasting coach."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Features' }]}
      between={<AppFeatures />}
    >
      <ContentSections sections={featuresExtraSections} />
      <div className="info-links">
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/autophagy-calculator">Autophagy Calculator</Link>
        <Link to="/blog">Blog</Link>
      </div>
    </InfoPage>
  )
}
