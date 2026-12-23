import { Link } from '../router'
import { CtaBand, Label, Ph } from '../components/ui'
import { clients, company, services, stats } from '../data'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <Label>{company.name}</Label>
            <h1>
              {company.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="lead">{company.intro}</p>
            <div className="btns">
              <Link className="btn b1" to="/kontak">
                Konsultasi sekarang
              </Link>
              <Link className="btn b2" to="/produk">
                Lihat produk aplikasi
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec man">
        <div className="wrap grid">
          <div>
            <Label>Profil singkat</Label>
            <h2>Banyak bagian, satu tujuan.</h2>
          </div>
          <div>
            {company.about.map((par) => (
              <p key={par}>{par}</p>
            ))}
            <p className="slogan">{company.slogan}</p>
            <Link className="more" to="/tentang">
              Selengkapnya tentang kami →
            </Link>
          </div>
        </div>
      </section>

      <section className="sec svc">
        <div className="wrap">
          <Label>Layanan unggulan</Label>
          <h2>Satu tim, banyak keahlian.</h2>
          <div className="svc-grid">
            {services.map((service) => (
              <Link className="svc-card" to="/layanan" key={service.slug}>
                <span className="dot" aria-hidden="true">
                  <b />
                  <b />
                  <b />
                </span>
                <b>{service.title}</b>
                <p>{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec stat-sec">
        <div className="wrap">
          <Label>Statistik perusahaan</Label>
          <div className="stats">
            {stats.map((item) => (
              <div className="stat" key={item.label}>
                <b>
                  <Ph>{item.value}</Ph>
                </b>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec cli-sec">
        <div className="wrap">
          <Label>Klien & partner</Label>
          <h2>Bekerja bersama banyak pihak.</h2>
          <div className="clients">
            {clients.map((client) => (
              <div className="cli" key={client}>
                <Ph>{client}</Ph>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
