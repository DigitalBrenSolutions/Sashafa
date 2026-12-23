import type { ReactNode } from 'react'
import { Link } from '../router'

export function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="lbl" style={light ? { color: '#9aa6d8' } : undefined}>
      <i>
        <b />
        <b />
        <b />
      </i>
      {children}
    </div>
  )
}

/** Penanda konten yang masih perlu diisi. */
export function Ph({ children }: { children: ReactNode }) {
  return <span className="ph">{children}</span>
}

export function Crumb({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="crumb" to={to}>
      ← {children}
    </Link>
  )
}

export function CtaBand() {
  return (
    <section className="sec ct">
      <div className="wrap grid">
        <div>
          <Label light>Konsultasi</Label>
          <h2>Siap menyusun sistemnya?</h2>
        </div>
        <div>
          <p>Ceritakan kebutuhan Anda. Kami bantu memetakan langkah paling masuk akal untuk memulainya.</p>
          <div className="btns">
            <Link className="btn b1" to="/kontak">
              Mulai konsultasi
            </Link>
            <Link className="btn b2" to="/layanan">
              Lihat layanan
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
