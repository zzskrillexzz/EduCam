import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Leaf, Menu, Close, ArrowRight } from './Icons.jsx'

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/tutoriales', label: 'Tutoriales' },
  { to: '/materiales', label: 'Materiales' },
  { to: '/laboratorios', label: 'Laboratorios' },
  { to: '/galeria', label: 'Galería' },
  { to: '/debate', label: 'Debate' },
  { to: '/juegos', label: 'Juegos' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="EduCam, ir al inicio">
          <span className="brand-mark">
            <Leaf size={22} />
          </span>
          <span className="brand-text">
            <strong>EduCam</strong>
            <small>Semillero de investigación</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Navegación principal">
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
            >
              {enlace.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/laboratorios" className="button button--primary button--sm header-cta">
            Explorar laboratorios
            <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="menu-movil" className={`mobile-panel${open ? ' is-open' : ''}`}>
        <nav aria-label="Navegación móvil">
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.to === '/'}
              className={({ isActive }) => (isActive ? 'mobile-link is-active' : 'mobile-link')}
            >
              {enlace.label}
              <ArrowRight size={18} />
            </NavLink>
          ))}
          <Link to="/laboratorios" className="button button--primary mobile-cta">
            Explorar laboratorios
            <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
