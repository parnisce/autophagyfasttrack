import PhoneMockup from './PhoneMockup'
import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <span className="section-label">Don&apos;t wait — start now</span>
          <h2 className="section-title">
            Download the app &amp; take the first step toward a healthier you.
          </h2>
          <p className="section-subtitle">
            Get your personalized autophagy timeline, custom fasting plan,
            and free wellness tips — all in one app.
          </p>
          <StoreBadges />
        </ScrollReveal>

        <ScrollReveal className="download-cta-phones" delay={150} aria-hidden="true">
          <PhoneMockup variant="dashboard" className="dl-phone-left" />
          <PhoneMockup variant="calculator" className="dl-phone-right" />
        </ScrollReveal>
      </div>
    </section>
  )
}
