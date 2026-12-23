import { Link } from '../router'
import { CtaBand, Label, Ph } from '../components/ui'
import { company, products } from '../data'

const TONES: Record<string, string> = {
  Available: 's-a',
  Beta: 's-b',
  Development: 's-d',
}

export default function Products() {
  return (
    <>
      <section className="sec prod">
        <div className="wrap">
          <Label>
            Produk aplikasi {company.brandApp}
          </Label>
          <h2>Katalog aplikasi kami.</h2>
          <p className="lead">
            Kumpulan aplikasi {company.brandApp} yang kami kembangkan untuk sekolah, pesantren, dan mitra perusahaan.
          </p>
          <div className="pg">
            {products.map((product) => (
              <Link className="pc" to={`/produk/${product.slug}`} key={product.slug}>
                <div className="pc-top">
                  <span className={`badge ${TONES[product.status] ?? 'neutral'}`}>
                    <Ph>{product.status}</Ph>
                  </span>
                  <span className="cat">
                    <Ph>{product.category}</Ph>
                  </span>
                </div>
                <b>{product.name}</b>
                <p>
                  <Ph>{product.summary}</Ph>
                </p>
                <em>Lihat detail →</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
