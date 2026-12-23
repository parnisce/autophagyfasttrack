import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import Breadcrumbs from '../components/Breadcrumbs'
import DownloadCTA from '../components/DownloadCTA'
import './LegalPage.css'
import './InfoPage.css'

// Shared shell for the standalone info pages (About, Features, How It Works, FAQ, AI facts).
// `between` is a full-width element rendered after the lead and before `children`.
export default function InfoPage({ meta, schema, title, lead, crumbs, between, children, cta = true }) {
  return (
    <>
      <PageMeta {...meta} />
      <JsonLd data={schema} />
      <Header />
      <div className="legal-page info-page">
        <section className="legal-hero">
          <div className="container">
            <h1>{title}</h1>
          </div>
        </section>
        <section className="container">
          <Breadcrumbs items={crumbs} />
          {lead && (
            <div className="legal-content info-lead-card">
              <p className="info-lead">{lead}</p>
            </div>
          )}
        </section>
        {between}
        {children && (
          <section className="container">
            <div className="legal-content">{children}</div>
          </section>
        )}
      </div>
      {cta && <DownloadCTA />}
      <Footer />
    </>
  )
}
