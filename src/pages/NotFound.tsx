import { Link } from '../router'
import { Label } from '../components/ui'

export default function NotFound() {
  return (
    <section className="sec nf">
      <div className="wrap">
        <Label>404</Label>
        <h2>Halaman tidak ditemukan.</h2>
        <p className="lead">Tautan yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
        <div className="btns">
          <Link className="btn b1" to="/">
            Kembali ke beranda
          </Link>
          <Link className="btn b2" to="/kontak">
            Hubungi kami
          </Link>
        </div>
      </div>
    </section>
  )
}
