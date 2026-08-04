import { useState } from 'react'
import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './FAQ.css'

const faqs = [
  {
    q: 'What is autophagy and why does it matter?',
    a: 'Autophagy is your body\'s natural process of cleaning out damaged cells and regenerating new ones. It typically activates during extended fasting — and knowing when it starts helps you fast smarter, not harder.',
  },
  {
    q: 'How does the Autophagy Calculator work?',
    a: 'Enter your weight, age, and activity level. Our science-backed algorithm estimates when autophagy likely begins for your body, when it peaks, how many calories you burn, and how much water you need.',
  },
  {
    q: 'Is this app good for fasting beginners?',
    a: 'Absolutely. Start with a 12:12 plan and gradually build up. The app guides you step-by-step with personalized schedules and daily tips so you never feel overwhelmed.',
  },
  {
    q: 'What can I eat and drink during my fast?',
    a: 'During fasting windows, stick to water, black coffee, and plain tea. The app includes hydration tracking and tips to help you stay on track without breaking your fast.',
  },
  {
    q: 'How is this different from other fasting apps?',
    a: 'Most apps only track time. Autophagy FastTrack shows you when cellular healing actually starts in your body — giving you a science-backed reason to stay consistent.',
  },
  {
    q: 'Is the app free to download?',
    a: 'Yes! Download Autophagy FastTrack for free on iOS and Android. Get your personalized autophagy timeline and fasting plan today.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="faq section-dark">
      <div className="container">
        <ScrollReveal className="faq-header">
          <span className="section-label">Let&apos;s Get You Started</span>
        </ScrollReveal>
        <ScrollRevealText
          text="We're Here to Help"
          className="section-title faq-header-title"
        />
        <ScrollReveal className="faq-header" delay={100}>
          <p className="section-subtitle">
            Common questions about autophagy, fasting, and how the app works.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="faq-list" stagger={70}>
          {faqs.map((item, i) => (
            <div key={item.q} className={`faq-item scroll-reveal-item ${open === i ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                {item.q}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
