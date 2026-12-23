import { Label, Ph } from '../components/ui'
import { careers, company, contact, mailLink } from '../data'

export default function Career() {
  return (
    <>
      <section className="sec job">
        <div className="wrap">
          <Label>Karier</Label>
          <h2>Tumbuh bersama kami.</h2>
          <p className="lead">
            Kami mencari orang yang senang menyusun bagian-bagian kecil menjadi sistem yang utuh. Kirim lamaran ke{' '}
            <Ph>{contact.email}</Ph>.
          </p>
          <div className="jobs">
            {careers.map((job, i) => (
              <div className="job-item" key={i}>
                <div>
                  <b>
                    <Ph>{job.title}</Ph>
                  </b>
                  <span>
                    <Ph>{job.type}</Ph> · <Ph>{job.location}</Ph>
                  </span>
                </div>
                <p>
                  <Ph>{job.desc}</Ph>
                </p>
                <a
                  className="btn b2"
                  href={mailLink(`Lamaran: posisi ${job.title}`, `Halo ${company.name}, saya ingin melamar posisi ini.`)}
                >
                  Kirim lamaran
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ct">
        <div className="wrap grid">
          <div>
            <Label light>Kirim lamaran</Label>
            <h2>Belum ada posisi yang cocok?</h2>
          </div>
          <div>
            <p>
              Kirimkan profil Anda dan ceritakan keahlian yang ingin dikembangkan. Kami akan menghubungi jika ada
              kesempatan yang sesuai.
            </p>
            <div className="btns">
              <a
                className="btn b1"
                href={mailLink('Lamaran kerja', `Halo ${company.name}, saya ingin mengirim lamaran.`)}
              >
                Kirim via email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
