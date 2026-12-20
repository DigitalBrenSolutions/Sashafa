import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import logo from './assets/logo.png'

const PAGES = [
  { path: '/tentang', label: 'Tentang', desc: 'Siapa kami dan cara kami bekerja.' },
  { path: '/logo', label: 'Filosofi', desc: 'Satu huruf dengan tiga makna di baliknya.' },
  { path: '/visi', label: 'Visi & Misi', desc: 'Arah yang kami tuju bersama.' },
  { path: '/nilai', label: 'Nilai', desc: 'Empat nilai yang kami pegang.' },
  { path: '/jejak', label: 'Jejak', desc: 'Perjalanan kami, kotak demi kotak.' },
  { path: '/tim', label: 'Tim', desc: 'Orang-orang di balik sistemnya.' },
  { path: '/kontak', label: 'Kontak', desc: 'Mari saling mengenal.' },
]

const TITLES: Record<string, string> = {
  '/': 'PT Sashafa Sinergi Intervisi – Profil Perusahaan',
  ...Object.fromEntries(PAGES.map((page) => [page.path, `${page.label} – PT Sashafa Sinergi Intervisi`])),
}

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

/* ---------- router ringan (URL bersih, tanpa dependensi) ---------- */

let subs: Array<() => void> = []

function normalize(pathname: string) {
  const path = pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

function navigate(to: string) {
  if (to === normalize(window.location.pathname)) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }
  window.history.pushState({}, '', to)
  window.scrollTo({ top: 0, behavior: 'instant' })
  subs.forEach((fn) => fn())
}

function usePath() {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  useEffect(() => {
    const sync = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', sync)
    subs.push(sync)
    return () => {
      window.removeEventListener('popstate', sync)
      subs = subs.filter((fn) => fn !== sync)
    }
  }, [])
  return path
}

function Link({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
    >
      {children}
    </a>
  )
}

/* ---------- halaman ---------- */

function Label({ children, light }: { children: ReactNode; light?: boolean }) {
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

function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <Label>PT Sashafa Sinergi Intervisi</Label>
            <h1>
              <span>Dari piksel,</span>
              <span>menjadi sistem.</span>
            </h1>
            <p className="lead">
              Kami percaya hal besar tersusun dari bagian-bagian kecil yang saling terhubung. Inilah cerita dan cara
              kami bekerja.
            </p>
            <div className="btns">
              <Link className="btn b1" to="/tentang">
                Kenali kami
              </Link>
              <Link className="btn b2" to="/logo">
                Makna logo kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec home">
        <div className="wrap">
          <Label>Telusuri</Label>
          <h2>Telusuri profil kami.</h2>
          <div className="cards">
            {PAGES.map((page) => (
              <Link className="card" to={page.path} key={page.path}>
                <b>{page.label}</b>
                <p>{page.desc}</p>
                <em aria-hidden="true">→</em>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Tentang() {
  return (
    <section className="sec man">
      <div className="wrap grid">
        <div>
          <Label>Siapa kami</Label>
          <h2>Banyak bagian, satu tujuan.</h2>
        </div>
        <div>
          <p>
            PT Sashafa Sinergi Intervisi berdiri dari keyakinan sederhana: kemajuan terjadi ketika orang-orang dengan
            pandangan berbeda mau duduk bersama dan menyatukannya.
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
  )
}

function Filosofi() {
  return (
    <section className="sec story">
      <div className="wrap grid">
        <div className="panel">
          <img src={logo} alt="Logo Sashafa Sinergi Intervisi" />
        </div>
        <div>
          <Label light>Filosofi logo</Label>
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
  )
}

function Visi() {
  return (
    <section className="sec vis">
      <div className="wrap">
        <Label>Visi & Misi</Label>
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
  )
}

function Nilai() {
  return (
    <section className="sec val">
      <div className="wrap">
        <Label>Nilai perusahaan</Label>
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
  )
}

function Jejak() {
  return (
    <section className="sec jr">
      <div className="wrap">
        <Label>Jejak perusahaan</Label>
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
  )
}

function Tim() {
  return (
    <section className="sec tm">
      <div className="wrap">
        <Label>Tim kami</Label>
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
  )
}

function Kontak() {
  return (
    <section className="sec ct">
      <div className="wrap grid">
        <div>
          <Label light>Kontak</Label>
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
  )
}

function TidakDitemukan() {
  return (
    <section className="sec nf">
      <div className="wrap">
        <Label>404</Label>
        <h2>Halaman tidak ditemukan.</h2>
        <p className="lead">Tautan yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
        <Link className="btn b1" to="/">
          Kembali ke beranda
        </Link>
      </div>
    </section>
  )
}

function renderPage(path: string) {
  switch (path) {
    case '/':
      return <Home />
    case '/tentang':
      return <Tentang />
    case '/logo':
      return <Filosofi />
    case '/visi':
      return <Visi />
    case '/nilai':
      return <Nilai />
    case '/jejak':
      return <Jejak />
    case '/tim':
      return <Tim />
    case '/kontak':
      return <Kontak />
    default:
      return <TidakDitemukan />
  }
}

function App() {
  const path = usePath()
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES['/']
  }, [path])

  return (
    <>
      <header className={solid || path !== '/' ? 'solid' : undefined}>
        <nav className="wrap" aria-label="Utama">
          <Link className="brand" to="/">
            <img src={logo} alt="" />
            <span>
              Sashafa Sinergi Intervisi
              <small>Profil Perusahaan</small>
            </span>
          </Link>
          <ul>
            {PAGES.map((page) => (
              <li key={page.path}>
                <Link
                  to={page.path}
                  className={path === page.path ? 'on' : undefined}
                  aria-current={path === page.path ? 'page' : undefined}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="page" key={path}>
        {renderPage(path)}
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
