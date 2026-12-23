import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, matchPath, usePath } from './router'
import { NAV, company, contact, pageTitle } from './data'
import logo from './assets/logo.png'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Portfolio from './pages/Portfolio'
import PortfolioDetail from './pages/PortfolioDetail'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import Career from './pages/Career'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

type Route = { pattern: string; render: (params: Record<string, string>) => ReactNode }

const ROUTES: Route[] = [
  { pattern: '/', render: () => <Home /> },
  { pattern: '/tentang', render: () => <About /> },
  { pattern: '/layanan', render: () => <Services /> },
  { pattern: '/produk', render: () => <Products /> },
  { pattern: '/produk/:slug', render: (params) => <ProductDetail slug={params.slug} /> },
  { pattern: '/portofolio', render: () => <Portfolio /> },
  { pattern: '/portofolio/:slug', render: (params) => <PortfolioDetail slug={params.slug} /> },
  { pattern: '/artikel', render: () => <Articles /> },
  { pattern: '/artikel/:slug', render: (params) => <ArticleDetail slug={params.slug} /> },
  { pattern: '/karier', render: () => <Career /> },
  { pattern: '/kontak', render: () => <Contact /> },
]

/** Tautan lama dari versi halaman tunggal. */
const LEGACY = ['/logo', '/visi', '/nilai', '/jejak', '/tim']

function resolve(path: string) {
  for (const route of ROUTES) {
    const params = matchPath(route.pattern, path)
    if (params) return route.render(params)
  }
  if (LEGACY.includes(path)) return <About />
  return <NotFound />
}

function App() {
  const path = usePath()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.title = pageTitle(path)
    setOpen(false)
  }, [path])

  return (
    <>
      <header className={solid || path !== '/' ? 'solid' : undefined}>
        <nav className="wrap" aria-label="Utama">
          <Link className="brand" to="/">
            <img src={logo} alt="" />
            <span>
              {company.short}
              <small>Profil Perusahaan</small>
            </span>
          </Link>

          <button
            className="burger"
            type="button"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={open ? 'open' : undefined}>
            {NAV.map((item) => {
              const active = item.path === '/' ? path === '/' : path.startsWith(item.path)
              return (
                <li key={item.path}>
                  <Link to={item.path} className={active ? 'on' : undefined} aria-current={active ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main className="page" key={path}>
        {resolve(path)}
      </main>

      <footer>
        <div className="wrap">
          <div className="f-brand">
            <b>{company.name}</b>
            <span>{company.tagline}</span>
          </div>
          <ul className="f-nav">
            {NAV.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <div className="f-ct">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>{contact.address}</span>
          </div>
        </div>
        <div className="wrap f-bottom">
          <span>© 2026 {company.name}. Hak cipta dilindungi.</span>
          <span>{company.tagline}</span>
        </div>
      </footer>
    </>
  )
}

export default App
