import { useEffect, useRef } from 'react'
import logo from './assets/logo.png'

const NAV = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#logo', label: 'Filosofi' },
  { href: '#visi', label: 'Visi & Misi' },
  { href: '#nilai', label: 'Nilai' },
  { href: '#jejak', label: 'Jejak' },
  { href: '#tim', label: 'Tim' },
  { href: '#kontak', label: 'Kontak' },
]

const FACTS = [
  { label: 'Bidang usaha', value: '[isi bidang usaha]' },
  { label: 'Tahun berdiri', value: '[isi tahun]' },
  { label: 'Kantor pusat', value: '[isi kota]' },
  { label: 'Legalitas', value: '[NIB / SK Kemenkumham]' },
]

const LOGO_MEANINGS = [
  {
    title: 'Pita yang menyatu',
    desc: 'Dua sisi pita bertemu membentuk huruf S. Itulah intervisi: dua pandangan menjadi satu bentuk.',
  },
  {
    title: 'Hitam menuju biru',
    desc: 'Gradasi dari gelap ke terang menggambarkan perjalanan dari gagasan yang belum jelas menuju arah yang terang.',
  },
  {
    title: 'Piksel yang bertebaran',
    desc: 'Setiap kotak kecil adalah ide, data, atau orang. Sinergi adalah kemampuan menyusunnya menjadi sistem yang utuh.',
  },
]

const MISSIONS = [
  { title: 'Mendengar', desc: 'Memahami kebutuhan dan sudut pandang mitra sebelum bertindak.' },
  { title: 'Menyatukan', desc: 'Mempertemukan keahlian dan gagasan menjadi rencana bersama.' },
  { title: 'Mewujudkan', desc: 'Menghasilkan karya yang terukur, tepat waktu, dan bertanggung jawab.' },
  { title: 'Bertumbuh', desc: 'Terus belajar dan berkembang bersama tim serta mitra.' },
]

const VALUES = [
  { title: 'Integritas', desc: 'Jujur dalam ucapan, konsisten dalam tindakan.', tone: 'k', filled: 1 },
  { title: 'Sinergi', desc: 'Kolaborasi lebih kuat daripada kerja sendiri.', tone: 'b', filled: 2 },
  { title: 'Wawasan', desc: 'Melihat dari banyak sudut sebelum memutuskan.', tone: 'c', filled: 4 },
  { title: 'Pertumbuhan', desc: 'Belajar, memperbaiki, dan berkembang bersama.', tone: 'v', filled: 6 },
]

const JOURNEY = [
  { year: '20XX', title: 'Berdiri', desc: '[tulis cerita pendirian]', placeholder: true },
  { year: '20XX', title: 'Kemitraan pertama', desc: '[tulis proyek atau mitra pertama]', placeholder: true },
  { year: '20XX', title: 'Berkembang', desc: '[tulis pencapaian atau ekspansi]', placeholder: true },
  { year: '2026', title: 'Hari ini', desc: 'Terus menyusun bagian-bagian kecil menjadi sistem yang utuh.', placeholder: false },
]

const TEAM = [
  { initials: 'DU', role: 'Direktur Utama' },
  { initials: 'DR', role: 'Direktur' },
  { initials: 'KD', role: 'Kepala Operasional' },
  { initials: 'KD', role: 'Kepala Keuangan' },
]

function App() {
  const headerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const onScroll = () => {
      headerRef.current?.classList.toggle('solid', window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = heroRef.current
    const logoImg = logoRef.current
    if (!canvas || !hero || !logoImg) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0
    let H = 0
    let cx = 0
    let cy = 0
    let R = 1
    let cells: { x: number; y: number; k: number; h: number }[] = []
    let mx = -999
    let my = -999
    let t = 0
    const S = 30
    const G = 9
    const stops: [number, number[]][] = [
      [0, [11, 11, 16]],
      [0.42, [24, 24, 34]],
      [0.6, [10, 99, 255]],
      [0.8, [0, 183, 255]],
      [1, [90, 28, 245]],
    ]

    const col = (k: number): number[] => {
      k = Math.max(0, Math.min(1, k))
      for (let i = 1; i < stops.length; i++) {
        if (k <= stops[i][0]) {
          const a = stops[i - 1]
          const b = stops[i]
          const u = (k - a[0]) / (b[0] - a[0])
          return [
            a[1][0] + (b[1][0] - a[1][0]) * u,
            a[1][1] + (b[1][1] - a[1][1]) * u,
            a[1][2] + (b[1][2] - a[1][2]) * u,
          ]
        }
      }
      return stops[4][1]
    }

    const hash = (i: number, j: number) => {
      const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
      return h - Math.floor(h)
    }

    const build = () => {
      const r = hero.getBoundingClientRect()
      const l = logoImg.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cx = l.left - r.left + l.width / 2
      cy = l.top - r.top + l.height / 2
      R = l.width / 2
      cells = []
      const wide = W > 920
      const step = S + G
      for (let i = 0; i < W / step + 1; i++) {
        for (let j = 0; j < H / step + 1; j++) {
          const x = i * step + (j % 2) * 10
          const y = j * step
          const dx = x - cx
          const dy = y - cy
          const d = Math.sqrt(dx * dx + dy * dy) / R
          let p = d < 1 ? 0 : d < 1.5 ? ((d - 1) / 0.5) * 0.5 : d < 2.6 ? 0.5 * (1 - (d - 1.5) / 1.1) : 0
          if (wide) p *= Math.max(0, Math.min(1, (x - W * 0.42) / (W * 0.18)))
          else p *= 0.55
          if (hash(i, j) < p) {
            const k = 0.5 + ((dx + dy) / (2.8 * R)) * 0.5
            cells.push({ x, y, k, h: hash(j, i) })
          }
        }
      }
    }

    let rafId = 0
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (let n = 0; n < cells.length; n++) {
        const q = cells[n]
        const dx = q.x - mx
        const dy = q.y - my
        const d = Math.sqrt(dx * dx + dy * dy)
        const boost = d < 170 ? 1 - d / 170 : 0
        const pulse = reduce ? 1 : 0.82 + 0.18 * Math.sin(t * 1.6 + q.h * 9)
        const sz = S * (0.55 + 0.45 * q.h) * pulse * (1 + boost * 0.7)
        const rgb = col(q.k + boost * 0.25)
        const ox = reduce ? 0 : Math.cos(t + q.h * 6) * 3 + (boost ? (dx / (d + 1)) * boost * 14 : 0)
        const oy = reduce ? 0 : Math.sin(t * 0.8 + q.h * 6) * 3 + (boost ? (dy / (d + 1)) * boost * 14 : 0)
        ctx.fillStyle = `rgb(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0})`
        const x = q.x + ox - sz / 2
        const y = q.y + oy - sz / 2
        const rr = sz * 0.18
        ctx.beginPath()
        ctx.moveTo(x + rr, y)
        ctx.arcTo(x + sz, y, x + sz, y + sz, rr)
        ctx.arcTo(x + sz, y + sz, x, y + sz, rr)
        ctx.arcTo(x, y + sz, x, y, rr)
        ctx.arcTo(x, y, x + sz, y, rr)
        ctx.fill()
      }
      t += 0.016
      if (!reduce) rafId = requestAnimationFrame(draw)
    }

    let started = false
    const go = () => {
      if (started) return
      started = true
      build()
      draw()
    }

    const onPointerMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    const onPointerLeave = () => {
      mx = -999
      my = -999
    }
    let rt = 0
    const onResize = () => {
      window.clearTimeout(rt)
      rt = window.setTimeout(() => {
        build()
        if (reduce) draw()
      }, 150)
    }

    hero.addEventListener('pointermove', onPointerMove)
    hero.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', onResize)
    if (logoImg.complete) go()
    else logoImg.addEventListener('load', go)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(rt)
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      logoImg.removeEventListener('load', go)
    }
  }, [])

  return (
    <>
      <header id="hd" ref={headerRef}>
        <nav className="wrap" aria-label="Utama">
          <a className="brand" href="#top">
            <img src={logo} alt="" />
            <span>
              Sashafa Sinergi Intervisi
              <small>Profil Perusahaan</small>
            </span>
          </a>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="hero" ref={heroRef}>
          <canvas id="cv" ref={canvasRef} aria-hidden="true" />
          <div className="wrap">
            <div>
              <div className="lbl" style={{ margin: 0 }}>
                <i>
                  <b />
                  <b />
                  <b />
                </i>
                PT Sashafa Sinergi Intervisi
              </div>
              <h1>
                <span>Dari piksel,</span>
                <span>menjadi sistem.</span>
              </h1>
              <p className="lead">
                Kami percaya hal besar tersusun dari bagian-bagian kecil yang saling terhubung. Inilah cerita dan cara
                kami bekerja.
              </p>
              <div className="btns">
                <a className="btn b1" href="#tentang">
                  Kenali kami
                </a>
                <a className="btn b2" href="#logo">
                  Makna logo kami
                </a>
              </div>
            </div>
            <div className="stage">
              <img
                id="lg"
                ref={logoRef}
                src={logo}
                alt="Logo PT Sashafa Sinergi Intervisi: huruf S berbentuk pita dengan piksel hitam dan biru"
              />
            </div>
          </div>
        </section>

        <section className="sec man" id="tentang">
          <div className="wrap grid">
            <div>
              <div className="lbl">
                <i>
                  <b />
                  <b />
                  <b />
                </i>
                Siapa kami
              </div>
              <h2>Banyak bagian, satu tujuan.</h2>
            </div>
            <div>
              <p>
                PT Sashafa Sinergi Intervisi berdiri dari keyakinan sederhana: kemajuan terjadi ketika orang-orang
                dengan pandangan berbeda mau duduk bersama dan menyatukannya.
              </p>
              <p>
                Karena itu kami bekerja dengan tiga kebiasaan: mendengar lebih dulu, menimbang dari banyak sudut, lalu
                bergerak ke satu arah yang disepakati.
              </p>
              <div className="facts">
                {FACTS.map((fact) => (
                  <div className="fact" key={fact.label}>
                    <small>{fact.label}</small>
                    <b>
                      <span className="ph">{fact.value}</span>
                    </b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec story" id="logo">
          <div className="wrap grid">
            <div className="panel">
              <img src={logo} alt="Logo Sashafa Sinergi Intervisi" />
            </div>
            <div>
              <div className="lbl" style={{ color: '#9aa6d8' }}>
                <i>
                  <b />
                  <b />
                  <b />
                </i>
                Filosofi logo
              </div>
              <h2>Satu huruf, tiga makna.</h2>
              {LOGO_MEANINGS.map((meaning) => (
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

        <section className="sec vis" id="visi">
          <div className="wrap">
            <div className="lbl">
              <i>
                <b />
                <b />
                <b />
              </i>
              Visi & Misi
            </div>
            <p className="big">
              Menjadi perusahaan yang mengubah banyak pandangan menjadi <u>satu arah yang jelas</u>.
            </p>
            <div className="mis">
              {MISSIONS.map((mission) => (
                <div className="m" key={mission.title}>
                  <h3>{mission.title}</h3>
                  <p>{mission.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec val" id="nilai">
          <div className="wrap">
            <div className="lbl">
              <i>
                <b />
                <b />
                <b />
              </i>
              Nilai perusahaan
            </div>
            <h2>Cara kami menyusun setiap pekerjaan.</h2>
            <div className="vg">
              {VALUES.map((value) => (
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

        <section className="sec jr" id="jejak">
          <div className="wrap">
            <div className="lbl">
              <i>
                <b />
                <b />
                <b />
              </i>
              Jejak perusahaan
            </div>
            <h2>Kotak demi kotak, kami tumbuh.</h2>
            <div className="rail">
              {JOURNEY.map((step) => (
                <div className="st" key={step.title}>
                  <b>{step.placeholder ? <span className="ph">{step.year}</span> : step.year}</b>
                  <h3>{step.title}</h3>
                  <p>{step.placeholder ? <span className="ph">{step.desc}</span> : step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec tm" id="tim">
          <div className="wrap">
            <div className="lbl">
              <i>
                <b />
                <b />
                <b />
              </i>
              Tim kami
            </div>
            <h2>Orang-orang di balik sistemnya.</h2>
            <div className="tg">
              {TEAM.map((member, i) => (
                <div className="pr" key={i}>
                  <div className="ph2">{member.initials}</div>
                  <div className="i">
                    <b>
                      <span className="ph">[Nama]</span>
                    </b>
                    <span>{member.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec ct" id="kontak">
          <div className="wrap grid">
            <div>
              <div className="lbl" style={{ color: '#9aa6d8' }}>
                <i>
                  <b />
                  <b />
                  <b />
                </i>
                Kontak
              </div>
              <h2>Mari saling mengenal.</h2>
            </div>
            <ul>
              <li>
                <small>Nama perusahaan</small>PT Sashafa Sinergi Intervisi
              </li>
              <li>
                <small>Alamat kantor</small>
                <span className="ph">[isi alamat lengkap]</span>
              </li>
              <li>
                <small>Email</small>
                <span className="ph">[info@domain.co.id]</span>
              </li>
              <li>
                <small>Telepon</small>
                <span className="ph">[+62 ...]</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© 2026 PT Sashafa Sinergi Intervisi. Hak cipta dilindungi.</span>
          <span>Dari piksel, menjadi sistem.</span>
        </div>
      </footer>
    </>
  )
}

export default App
