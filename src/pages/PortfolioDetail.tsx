import { Crumb, Label, Ph } from '../components/ui'
import { projects } from '../data'
import NotFound from './NotFound'

export default function PortfolioDetail({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFound />

  return (
    <>
      <section className="sec det">
        <div className="wrap">
          <Crumb to="/portofolio">Daftar proyek</Crumb>
          <span className="cat">
            <Ph>{project.category}</Ph>
          </span>
          <h2>
            <Ph>{project.title}</Ph>
          </h2>
          <p className="lead">
            <Ph>{project.summary}</Ph>
          </p>
          <div className="facts">
            <div className="fact">
              <small>Klien</small>
              <b>
                <Ph>{project.client}</Ph>
              </b>
            </div>
            <div className="fact">
              <small>Tahun</small>
              <b>
                <Ph>{project.year}</Ph>
              </b>
            </div>
          </div>
        </div>
      </section>

      <section className="sec shots-sec">
        <div className="wrap">
          <Label>Screenshot aplikasi</Label>
          <div className="shots">
            {project.shots.map((shot) => (
              <div className="shot" key={shot}>
                <Ph>{shot}</Ph>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec val">
        <div className="wrap">
          <Label>Studi kasus</Label>
          <h2>Tiga bagian yang kami ukur.</h2>
          <div className="cases">
            <div className="case">
              <h3>Masalah</h3>
              <p>
                <Ph>{project.problem}</Ph>
              </p>
            </div>
            <div className="case">
              <h3>Solusi</h3>
              <p>
                <Ph>{project.solution}</Ph>
              </p>
            </div>
            <div className="case">
              <h3>Hasil</h3>
              <p>
                <Ph>{project.result}</Ph>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec det2">
        <div className="wrap">
          <Label>Teknologi yang digunakan</Label>
          <div className="chips">
            {project.tech.map((item) => (
              <span className="chip" key={item}>
                <Ph>{item}</Ph>
              </span>
            ))}
          </div>
          <blockquote className="quote">
            <p>
              <Ph>{project.testimonial.quote}</Ph>
            </p>
            <cite>
              <Ph>{project.testimonial.name}</Ph> — <Ph>{project.testimonial.role}</Ph>
            </cite>
          </blockquote>
        </div>
      </section>
    </>
  )
}
