import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './AppFeatures.css'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    ),
    title: 'Autophagy Timer',
    description: 'A live timer shows time fasted and time left, with four stage markers along the ring: glucose, ketosis, autophagy active and deep autophagy.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="4" y="2" width="16" height="20" rx="2" /><line x1="8" y1="6" x2="16" y2="6" /><line x1="8" y1="10" x2="16" y2="10" /><line x1="8" y1="14" x2="12" y2="14" /></svg>
    ),
    title: 'Autophagy Calculator',
    description: 'Enter your fasting length and details to see when autophagy is likely to start, get AI tips and a suggested schedule that starts at 8:00 AM by default.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
    ),
    title: 'My Schedule',
    description: 'Build a plan with your own fasting length and start time, and optionally add your fasts to your phone calendar. Premium adds unlimited scheduling and Fast Later.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
    ),
    title: 'Log Past Fasts & History',
    description: 'Forgot the timer? Log a fast you already did. See your history in Fasting History, with weekly, monthly and yearly metrics on Premium.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>
    ),
    title: 'Weight, BMI & Water',
    description: 'Log your weight and see your progress against your starting and goal weight, check your BMI, and track a daily water goal.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
    ),
    title: 'Smart Reminders',
    description: 'Get reminders when a fast is about to start and when it ends, so you know when it\'s time to eat.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
    ),
    title: 'Sarah, Your AI Coach',
    description: 'Premium members can chat with Sarah, an AI fasting coach who gives encouragement, check-ins and a weekly summary. She is an AI, not a doctor.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="8" r="6" /><path d="M15.48 12.89L17 22l-5-3-5 3 1.52-9.11" /></svg>
    ),
    title: 'Achievements',
    description: 'Level up across 15 levels, from your first fasting day to 365 days. Only fasts that reach their end time count. Share your badges.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
    title: 'Invite Friends',
    description: 'Share your personal code. Every 5 friends who complete their first fast earn you 1 month of Premium, and months stack.',
  },
]

export default function AppFeatures() {
  return (
    <section id="features" className="app-features section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">Features</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Everything You Need to Fast Smarter"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            A fasting timer, autophagy calculator, schedules, tracking and an AI coach in one
            simple app. Autophagy timings are estimates, not medical advice.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="features-grid" stagger={90}>
          {features.map((feature) => (
            <article key={feature.title} className="feature-card scroll-reveal-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
