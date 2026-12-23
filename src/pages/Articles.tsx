import { useState } from 'react'
import { Link } from '../router'
import { CtaBand, Label, Ph } from '../components/ui'
import { articleCategories, articles } from '../data'

export default function Articles() {
  const [category, setCategory] = useState('Semua')
  const [tag, setTag] = useState('')
  const categories = ['Semua', ...articleCategories]

  const list = articles.filter((article) => {
    if (category !== 'Semua' && article.category !== category) return false
    if (tag && !article.tags.includes(tag)) return false
    return true
  })

  return (
    <>
      <section className="sec art">
        <div className="wrap">
          <Label>Artikel & berita</Label>
          <h2>Publikasi perusahaan.</h2>
          <p className="lead">
            Kabar kegiatan, informasi teknologi, artikel perusahaan, dan pengumuman resmi kami.
          </p>

          <div className="chips filters">
            {categories.map((item) => (
              <button
                type="button"
                className={`chip ${item === category ? 'on' : ''}`}
                onClick={() => setCategory(item)}
                key={item}
              >
                {item}
              </button>
            ))}
            {tag && (
              <button type="button" className="chip on" onClick={() => setTag('')}>
                #{tag} ✕
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <p className="empty">Belum ada artikel pada kategori ini.</p>
          ) : (
            <div className="art-grid">
              {list.map((article) => (
                <article className="art-card" key={article.slug}>
                  <span className="cat">{article.category}</span>
                  <Link to={`/artikel/${article.slug}`}>
                    <b>
                      <Ph>{article.title}</Ph>
                    </b>
                  </Link>
                  <p>
                    <Ph>{article.excerpt}</Ph>
                  </p>
                  <div className="tags">
                    {article.tags.map((item) => (
                      <button type="button" className="tag" onClick={() => setTag(item)} key={item}>
                        #{item}
                      </button>
                    ))}
                    <span className="date">
                      <Ph>{article.date}</Ph>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
