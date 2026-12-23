import { Crumb, Label, Ph } from '../components/ui'
import { articles } from '../data'
import NotFound from './NotFound'

export default function ArticleDetail({ slug }: { slug: string }) {
  const article = articles.find((item) => item.slug === slug)
  if (!article) return <NotFound />

  return (
    <section className="sec det art-det">
      <div className="wrap">
        <Crumb to="/artikel">Artikel & berita</Crumb>
        <span className="cat">{article.category}</span>
        <h2>
          <Ph>{article.title}</Ph>
        </h2>
        <p className="meta">
          <Ph>{article.date}</Ph>
        </p>
        <div className="body">
          {article.body.map((paragraph) => (
            <p key={paragraph}>
              <Ph>{paragraph}</Ph>
            </p>
          ))}
        </div>
        <Label>Kategori & tag</Label>
        <div className="chips">
          <span className="chip on">{article.category}</span>
          {article.tags.map((item) => (
            <span className="chip" key={item}>
              #{item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
