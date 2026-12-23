import { CtaBand, Label } from '../components/ui'
import { services } from '../data'

export default function Services() {
  return (
    <>
      <section className="sec svcl">
        <div className="wrap">
          <Label>Layanan</Label>
          <h2>Yang bisa kami kerjakan untuk Anda.</h2>
          <p className="lead">
            Mulai dari perencanaan sampai pemeliharaan setelah sistem berjalan. Berikut layanan utama kami.
          </p>
          <div className="svc-list">
            {services.map((service) => (
              <article className="svc-full" key={service.slug}>
                <div className="svc-head">
                  <span className="dot" aria-hidden="true">
                    <b />
                    <b />
                    <b />
                  </span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.desc}</p>
                <ul className="checks">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
