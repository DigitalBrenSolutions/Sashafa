import { useEffect, useState } from 'react'
import type { ComponentProps } from 'react'

let listeners: Array<() => void> = []

export function normalize(pathname: string) {
  const path = pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

export function navigate(to: string) {
  if (to === normalize(window.location.pathname)) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }
  window.history.pushState({}, '', to)
  window.scrollTo({ top: 0, behavior: 'instant' })
  listeners.forEach((fn) => fn())
}

export function usePath() {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  useEffect(() => {
    const sync = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', sync)
    listeners.push(sync)
    return () => {
      window.removeEventListener('popstate', sync)
      listeners = listeners.filter((fn) => fn !== sync)
    }
  }, [])
  return path
}

/** Cocokkan pola seperti `/produk/:slug` dengan path saat ini. */
export function matchPath(pattern: string, path: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean)
  const s = path.split('/').filter(Boolean)
  if (p.length !== s.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(s[i])
    else if (p[i] !== s[i]) return null
  }
  return params
}

type LinkProps = { to: string } & Omit<ComponentProps<'a'>, 'href' | 'onClick'>

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a
      href={to}
      {...rest}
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
