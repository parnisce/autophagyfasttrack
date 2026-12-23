import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import './LegalPage.css'
import './InfoPage.css'

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page not found | Autophagy FastTrack"
        description="This page could not be found. Try the Autophagy FastTrack homepage, features, FAQ or blog."
        path="/404"
        noindex
      />
      <Header />
      <div className="legal-page info-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Page not found</h1>
          </div>
        </section>
        <section className="container">
          <div className="legal-content">
            <p>Sorry, we couldn&apos;t find that page. Try one of these instead:</p>
            <div className="info-links">
              <Link to="/">Home</Link>
              <Link to="/features">Features</Link>
              <Link to="/how-it-works">How It Works</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/autophagy-calculator">Autophagy Calculator</Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
