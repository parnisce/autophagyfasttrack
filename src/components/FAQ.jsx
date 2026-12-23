import { useState } from 'react'
import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import { faqs } from '../data/faqs'
import './FAQ.css'

const categories = [...new Set(faqs.map((item) => item.category))]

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
            Answers about autophagy, fasting, Premium, privacy and how the app works.
          </p>
        </ScrollReveal>

        {categories.map((category) => (
          <div key={category} className="faq-group">
            <h3 className="faq-group-title">{category}</h3>
            <ScrollRevealGroup className="faq-list" stagger={70}>
              {faqs
                .filter((item) => item.category === category)
                .map((item) => (
                  <div key={item.q} className={`faq-item scroll-reveal-item ${open === item.q ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpen(open === item.q ? null : item.q)}
                      aria-expanded={open === item.q}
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
        ))}
      </div>
    </section>
  )
}
