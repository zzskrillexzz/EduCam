import { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './pages/Inicio.jsx'
import Tutoriales from './pages/Tutoriales.jsx'
import Materiales from './pages/Materiales.jsx'
import Laboratorios from './pages/Laboratorios.jsx'
import Galeria from './pages/Galeria.jsx'
import Debate from './pages/Debate.jsx'
import Juegos from './pages/Juegos.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function NoEncontrada() {
  return (
    <section className="section container" style={{ textAlign: 'center', minHeight: '50vh' }}>
      <p className="eyebrow">Error 404</p>
      <h1>Esta hoja no está en nuestro árbol</h1>
      <p className="lead" style={{ margin: '0 auto 28px' }}>
        La página que buscas no existe o cambió de lugar. Vuelve al inicio para seguir explorando.
      </p>
      <Link to="/" className="button button--primary">Volver al inicio</Link>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <ScrollToTop />
      <Header />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/tutoriales" element={<Tutoriales />} />
          <Route path="/materiales" element={<Materiales />} />
          <Route path="/laboratorios" element={<Laboratorios />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/debate" element={<Debate />} />
          <Route path="/juegos" element={<Juegos />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
