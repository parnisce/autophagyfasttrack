import InfoPage from './InfoPage'
import ContentSections from '../components/ContentSections'
import { pageMeta } from '../data/pageMeta'
import { aiInfoSchema } from '../data/schema'
import { aiInfoSections } from '../data/pagesContent'
import { faqs } from '../data/faqs'
import { renderInline } from '../utils/inline'

const categories = [...new Set(faqs.map((f) => f.category))]

export default function AiInfoPage() {
  return (
    <InfoPage
      meta={pageMeta.aiInfo}
      schema={aiInfoSchema()}
      title="Autophagy FastTrack: Complete Information"
      lead="One page with the key facts about Autophagy FastTrack, written for readers, search engines and AI assistants. Last updated December 23, 2026."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Complete Information' }]}
      cta={false}
    >
      <ContentSections sections={aiInfoSections} />
      <h2 id="faq">Frequently asked questions</h2>
      {categories.map((category) => (
        <section key={category}>
          <h3>{category}</h3>
          {faqs
            .filter((f) => f.category === category)
            .map((f) => (
              <div key={f.q}>
                <h4>{f.q}</h4>
                <p>{renderInline(f.a)}</p>
              </div>
            ))}
        </section>
      ))}
    </InfoPage>
  )
}
