import { CtaBand, Label, Ph } from '../components/ui'
import logo from '../assets/logo.png'
import { company, journey, legal, logoMeanings, org, team, values } from '../data'

export default function About() {
  return (
    <>
      <section className="sec man">
        <div className="wrap grid">
          <div>
            <Label>Tentang kami</Label>
            <h2>Banyak bagian, satu tujuan.</h2>
          </div>
          <div>
            {company.about.map((par) => (
              <p key={par}>{par}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec jr">
        <div className="wrap">
          <Label>Sejarah perusahaan</Label>
          <h2>Kotak demi kotak, kami tumbuh.</h2>
          <div className="rail">
            {journey.map((step) => (
              <div className="st" key={step.title}>
                <b>
                  <Ph>{step.year}</Ph>
                </b>
                <h3>{step.title}</h3>
                <p>
                  <Ph>{step.desc}</Ph>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec vis">
        <div className="wrap">
          <Label>Visi & Misi</Label>
          <p className="big">
            Menjadi perusahaan yang mengubah banyak pandangan menjadi <u>satu arah yang jelas</u>.
          </p>
          <div className="mis">
            {company.missions.map((mission) => (
              <div className="m" key={mission.title}>
                <h3>{mission.title}</h3>
                <p>{mission.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec val">
        <div className="wrap">
          <Label>Nilai perusahaan</Label>
          <h2>Cara kami menyusun setiap pekerjaan.</h2>
          <div className="vg">
            {values.map((value) => (
              <div className="v" key={value.title}>
                <div className="px">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <b key={i} className={i < value.filled ? value.tone : undefined} />
                  ))}
                </div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec val legal">
        <div className="wrap">
          <Label>Legalitas perusahaan</Label>
          <h2>Legalitas dan data resmi.</h2>
          <div className="facts">
            {legal.map((item) => (
              <div className="fact" key={item.label}>
                <small>{item.label}</small>
                <b>
                  <Ph>{item.value}</Ph>
                </b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec org-sec">
        <div className="wrap">
          <Label>Struktur organisasi</Label>
          <h2>Siapa bertanggung jawab atas apa.</h2>
          <div className="org">
            <div className="node top">
              <span>{org.head.role}</span>
              <Ph>{org.head.name}</Ph>
            </div>
            <div className="line" aria-hidden="true" />
            <div className="node mid">
              <span>{org.middle.role}</span>
              <Ph>{org.middle.name}</Ph>
            </div>
            <div className="line" aria-hidden="true" />
            <div className="row">
              {org.divisions.map((division) => (
                <div className="node" key={division.role}>
                  <span>{division.role}</span>
                  <Ph>{division.name}</Ph>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec tm">
        <div className="wrap">
          <Label>Profil tim</Label>
          <h2>Orang-orang di balik sistemnya.</h2>
          <div className="tg">
            {team.map((member) => (
              <div className="pr" key={member.role}>
                <div className="ph2">{member.initials}</div>
                <div className="i">
                  <b>
                    <Ph>{member.name}</Ph>
                  </b>
                  <span>{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec story">
        <div className="wrap grid">
          <div className="panel">
            <img src={logo} alt="Logo Sashafa Sinergi Intervisi" />
          </div>
          <div>
            <Label light>Filosofi logo</Label>
            <h2>Satu huruf, tiga makna.</h2>
            {logoMeanings.map((meaning) => (
              <div className="n" key={meaning.title}>
                <em />
                <div>
                  <h3>{meaning.title}</h3>
                  <p>{meaning.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
