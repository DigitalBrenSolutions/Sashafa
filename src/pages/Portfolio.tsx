import { Link } from '../router'
import { CtaBand, Label, Ph } from '../components/ui'
import { projects } from '../data'

export default function Portfolio() {
  return (
    <>
      <section className="sec pf">
        <div className="wrap">
          <Label>Portofolio</Label>
          <h2>Proyek dan studi kasus kami.</h2>
          <p className="lead">
            Sebagian pekerjaan yang telah kami kerjakan bersama klien. Setiap proyek dilengkapi studi kasus singkat.
          </p>
          <div className="pf-grid">
            {projects.map((project) => (
              <Link className="pf-card" to={`/portofolio/${project.slug}`} key={project.slug}>
                <div className="pf-shot">
                  <Ph>{project.shots[0]}</Ph>
                </div>
                <div className="pf-body">
                  <span className="cat">
                    <Ph>{project.category}</Ph>
                  </span>
                  <b>
                    <Ph>{project.title}</Ph>
                  </b>
                  <p>
                    <Ph>{project.summary}</Ph>
                  </p>
                  <span className="meta">
                    <Ph>{project.client}</Ph> · <Ph>{project.year}</Ph>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
