import { Link, Navigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getPostBySlug } from '../data/blogPosts'
import './BlogPages.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <>
      <Header />
      <div className="blog-page">
        <section className="container blog-post-hero">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="blog-post-hero-image"
          />

          <div className="blog-post-header">
            <span className="blog-post-tag">{post.tag}</span>
            <h1>{post.title}</h1>
            <div className="blog-post-meta">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <article className="blog-post-content">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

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
