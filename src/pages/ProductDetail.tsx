import { Link } from '../router'
import { Crumb, Label, Ph } from '../components/ui'
import { company, contact, products, waLink } from '../data'
import NotFound from './NotFound'

const TONES: Record<string, string> = {
  Available: 's-a',
  Beta: 's-b',
  Development: 's-d',
}

export default function ProductDetail({ slug }: { slug: string }) {
  const product = products.find((item) => item.slug === slug)
  if (!product) return <NotFound />

  const requestText = `Halo ${company.name}, saya ingin meminta demo aplikasi ${product.name}.`
  const links = [
    { label: 'Demo aplikasi', url: product.demo, primary: true },
    { label: 'Login aplikasi', url: product.login, primary: false },
    { label: 'Dokumentasi', url: product.docs, primary: false },
  ]

  return (
    <>
      <section className="sec det">
        <div className="wrap">
          <Crumb to="/produk">Katalog produk</Crumb>
          <div className="det-head">
            <div>
              <span className={`badge ${TONES[product.status] ?? 'neutral'}`}>
                <Ph>{product.status}</Ph>
              </span>
              <span className="cat">
                <Ph>{product.category}</Ph>
              </span>
              <h2>{product.name}</h2>
              <p className="lead">
                <Ph>{product.tagline}</Ph>
              </p>
            </div>
            <p className="det-sum">
              <Ph>{product.summary}</Ph>
            </p>
          </div>

          <div className="btns act">
            {links.map((link) =>
              link.url ? (
                <a className={`btn ${link.primary ? 'b1' : 'b2'}`} href={link.url} key={link.label}>
                  {link.label}
                </a>
              ) : (
                <span className={`btn ${link.primary ? 'b1' : 'b2'} off`} key={link.label}>
                  {link.label}
                </span>
              ),
            )}
            <Link className="btn b2" to="/kontak">
              Request demo / konsultasi
            </Link>
            <a className="wa" href={waLink(requestText)}>
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="sec shots-sec">
        <div className="wrap">
          <Label>Tampilan aplikasi</Label>
          <h2>Screenshot & preview dashboard.</h2>
          <div className="shots">
            {['[screenshot 1]', '[screenshot 2]', '[screenshot 3]'].map((shot) => (
              <div className="shot" key={shot}>
                <Ph>{shot}</Ph>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec val">
        <div className="wrap">
          <div className="col2">
            <div>
              <Label>Manfaat</Label>
              <ul className="checks">
                {product.benefits.map((item) => (
                  <li key={item}>
                    <Ph>{item}</Ph>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Daftar fitur</Label>
              <ul className="checks">
                {product.features.map((item) => (
                  <li key={item}>
                    <Ph>{item}</Ph>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec det2">
        <div className="wrap">
          <div className="col2">
            <div>
              <Label>Target pengguna</Label>
              <ul className="checks">
                {product.users.map((item) => (
                  <li key={item}>
                    <Ph>{item}</Ph>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Teknologi yang digunakan</Label>
              <div className="chips">
                {product.tech.map((item) => (
                  <span className="chip" key={item}>
                    <Ph>{item}</Ph>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec ct">
        <div className="wrap grid">
          <div>
            <Label light>Dokumentasi & panduan</Label>
            <h2>Butuh panduan penggunaan?</h2>
          </div>
          <div>
            <p>
              Panduan penggunaan, manual pengguna, dan materi pelatihan {product.name} disiapkan menyusul. Hubungi kami
              untuk mendapatkan akses dokumen atau jadwal pendampingan.
            </p>
            <div className="btns">
              <Link className="btn b1" to="/kontak">
                Minta dokumentasi
              </Link>
              <a className="btn b2 on-dark" href={`mailto:${contact.email}`}>
                Email kami
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
