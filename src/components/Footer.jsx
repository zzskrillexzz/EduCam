import { Link } from 'react-router-dom'
import { Leaf, Mail, MapPin, Instagram, Youtube, Heart } from './Icons.jsx'

const secciones = [
  { to: '/tutoriales', label: 'Tutoriales' },
  { to: '/materiales', label: 'Materiales de apoyo' },
  { to: '/laboratorios', label: 'Laboratorios virtuales' },
  { to: '/galeria', label: 'Fotos grupales' },
  { to: '/debate', label: 'Espacio de debate' },
  { to: '/juegos', label: 'Juegos pedagógicos' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand--footer">
            <span className="brand-mark">
              <Leaf size={22} />
            </span>
            <span className="brand-text">
              <strong>EduCam</strong>
              <small>Semillero de investigación</small>
            </span>
          </Link>
          <p>
            Un espacio digital de aprendizaje colaborativo donde la ciencia se explora, se
            experimenta y se construye colectivamente.
          </p>
          <div className="footer-social" aria-label="Redes del semillero">
            <a href="#instagram" aria-label="Instagram del semillero">
              <Instagram size={18} />
            </a>
            <a href="#youtube" aria-label="Canal de YouTube del semillero">
              <Youtube size={18} />
            </a>
            <a href="mailto:semillero.educam@colegio.edu.co" aria-label="Escribir al semillero">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Explora</h3>
          <ul>
            {secciones.map((s) => (
              <li key={s.to}>
                <Link to={s.to}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>El semillero</h3>
          <ul>
            <li><a href="/#nosotros">Quiénes somos</a></li>
            <li><a href="/#enfoque">Nuestro enfoque</a></li>
            <li><a href="/#preguntas">Preguntas frecuentes</a></li>
            <li><a href="mailto:semillero.educam@colegio.edu.co">Escríbenos</a></li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h3>Encuéntranos</h3>
          <p>
            <MapPin size={18} />
            <span>Institución Educativa<br />Ciencias Naturales · Colombia</span>
          </p>
          <p>
            <Mail size={18} />
            <a href="mailto:semillero.educam@colegio.edu.co">semillero.educam@colegio.edu.co</a>
          </p>
          <p className="footer-note">
            Prototipo académico · sin base de datos. Los contenidos y las imágenes son de
            demostración.
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 EduCam · Semillero de investigación en Ciencias Naturales.</p>
        <p className="footer-love">
          Hecho con <Heart size={14} /> para aprender en comunidad.
        </p>
      </div>
    </footer>
  )
}
