import ScrollReveal from './ScrollReveal'
import SectionCta from './SectionCta'
import './HeroIntro.css'

export default function HeroIntro({ showMoreLink = false }) {
  return (
    <section id="about" className="hero-intro section-dark">
      <div className="container hero-intro-grid">
        <ScrollReveal as="article" className="intro-card" delay={0}>
          <h2>What does &ldquo;Autophagy&rdquo; mean?</h2>
          <p>
            <strong className="intro-highlight">Autophagy</strong> (from Greek{' '}
            <em>auto</em>, meaning self, and <em>phagein</em>, meaning to eat)
            is your body&apos;s natural process of cleaning out damaged cells
            and regenerating new, healthier ones.
          </p>
          <p>
            During fasting, autophagy activates as your body switches from
            digesting food to repairing itself at the{' '}
            <strong className="intro-highlight">cellular level</strong> — making
            it one of the most powerful benefits of intermittent fasting.
          </p>
        </ScrollReveal>

        <ScrollReveal as="article" className="intro-about" delay={120}>
          <h2>
            About <span className="intro-accent">Us</span>
          </h2>
          <p>
            Autophagy FastTrack is a fasting tracker built around autophagy.
            Instead of guessing, our app uses your details and general
            research to estimate when autophagy may begin and shows it on a
            live timeline.
          </p>
          <p>
            Every fast becomes purposeful, informed, and effective — whether
            you&apos;re just starting with a 12-hour overnight fast or building
            up gradually. Timelines are estimates, not medical advice.
          </p>
        </ScrollReveal>

        {showMoreLink && <SectionCta to="/about-us">More about us</SectionCta>}
      </div>
    </section>
  )
}
