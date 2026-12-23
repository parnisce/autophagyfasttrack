import { Link } from 'react-router-dom'
import InfoPage from './InfoPage'
import FAQ from '../components/FAQ'
import { pageMeta } from '../data/pageMeta'
import { faqPageSchema } from '../data/schema'

export default function FaqPage() {
  return (
    <InfoPage
      meta={pageMeta.faq}
      schema={faqPageSchema()}
      title="Frequently Asked Questions"
      lead="Answers about autophagy, fasting, the timer and calculator, Premium, Sarah the AI coach, privacy and fasting safety. Can't find yours? Email support@autophagytools.com."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      between={<FAQ pageHeading />}
    >
      <div className="info-links">
        <Link to="/features">Features</Link>
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/contact-us">Contact Us</Link>
        <Link to="/privacy-policy">Privacy Policy</Link>
      </div>
    </InfoPage>
  )
}
