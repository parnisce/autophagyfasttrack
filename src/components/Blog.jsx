import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './Blog.css'

const posts = [
  {
    tag: 'Fasting Basics',
    title: 'When Does Autophagy Actually Start? A Science-Backed Guide',
    excerpt:
      'Autophagy doesn\'t begin the moment you stop eating. Learn the real timeline and how to optimize your fasts for cellular healing.',
    image: '/images/blog/autophagy-guide.png',
    imageAlt: 'Abstract cellular renewal illustration in purple and pink',
    readTime: '6 min read',
  },
  {
    tag: 'Fasting Method',
    title: '12:12 vs 16:8 vs 20:4 — Which Schedule Is Right for You?',
    excerpt:
      'Not all fasting windows work for everyone. Compare the most popular schedules and find the one that fits your lifestyle.',
    image: '/images/blog/fasting-schedules.png',
    imageAlt: 'Fasting schedule comparison with clock arcs',
    readTime: '5 min read',
  },
  {
    tag: 'Mind Wellness',
    title: '5 Ways to Beat Fasting Cravings Without Breaking Your Fast',
    excerpt:
      'Cravings hit hardest in the first few hours. Here are proven distraction techniques to keep you on track.',
    image: '/images/blog/beat-cravings.png',
    imageAlt: 'Mindful wellness illustration for beating cravings',
    readTime: '4 min read',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="blog section-dark">
      <div className="container">
        <ScrollReveal className="blog-header">
          <span className="section-label">Fast Smart. Heal Better.</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Latest from Our Blog"
          className="section-title section-title--light blog-header-title"
        />
        <ScrollReveal className="blog-header-sub" delay={120}>
          <p className="section-subtitle section-subtitle--light">
            Science-backed guides, fasting tips, and wellness insights to help you fast smarter.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="blog-grid" stagger={120}>
          {posts.map((post) => (
            <a key={post.title} href="#" className="blog-card scroll-reveal-item">
              <div className="blog-image-wrap">
                <img src={post.image} alt={post.imageAlt} className="blog-image" loading="lazy" />
                <span className="blog-tag">{post.tag}</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="blog-read-more">
                  Read article
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
