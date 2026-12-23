import { Link, Navigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import Breadcrumbs from '../components/Breadcrumbs'
import BlogCard from '../components/BlogCard'
import { getPostBySlug, getPostMeta, getRelatedPosts } from '../data/blogPosts'
import { renderInline } from '../utils/inline'
import { blogPostSchema } from '../data/schema'
import './BlogPages.css'
import './InfoPage.css'
import '../components/Blog.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const meta = getPostMeta(post)
  const related = getRelatedPosts(post)

  return (
    <>
      <PageMeta
        title={meta.title}
        description={meta.description}
        path={meta.path ?? `/blog/${slug}`}
        image={post.ogImage ?? post.image}
        type="article"
        publishedTime={post.date}
      />
      <JsonLd data={blogPostSchema(post, meta)} />
      <Header />
      <div className="blog-page">
        <section className="container blog-post-hero">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: post.title },
            ]}
          />
          <img
            src={post.image}
            alt={post.imageAlt}
            className="blog-post-hero-image"
            width="1600"
            height="1000"
            fetchPriority="high"
          />

          <div className="blog-post-header">
            <span className="blog-post-tag">{post.tag}</span>
            <h1>{post.title}</h1>
            <div className="blog-post-meta">
              <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time>
              <span>{post.readTime}</span>
            </div>
          </div>

          <article className="blog-post-content">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.filter(Boolean).map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{renderInline(paragraph)}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{renderInline(item)}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

          <aside className="blog-post-cta" aria-label="Try Autophagy FastTrack">
            <h2>Plan your next fast with Autophagy FastTrack</h2>
            <p>
              Estimate when autophagy may begin with the free{' '}
              <Link to="/autophagy-calculator">autophagy calculator</Link>, build a plan with the{' '}
              <Link to="/fasting-schedule-generator">fasting schedule generator</Link>, or see{' '}
              <Link to="/features">all app features</Link> and{' '}
              <Link to="/how-it-works">how it works</Link>. Estimates only, not medical advice.
            </p>
          </aside>

          <section className="blog-related" aria-labelledby="related-heading">
            <h2 id="related-heading">Related articles</h2>
            <div className="blog-page-grid">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </section>

          <div className="blog-post-nav">
            <Link to="/blog">← All blog posts</Link>
            <Link to="/">Back to homepage</Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
