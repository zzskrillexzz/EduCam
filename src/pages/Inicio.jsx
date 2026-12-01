import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Leaf, Play, Book, Flask, Camera, Chat, Game, ArrowRight, Sparkles, Users,
  Check, Quote, Lightbulb, Droplet,
} from '../components/Icons.jsx'
import { modulos, estadisticas, pilares, preguntasFrecuentes } from '../data/content.js'

const iconos = { play: Play, book: Book, flask: Flask, camera: Camera, chat: Chat, game: Game, sparkles: Sparkles, users: Users }

const muestras = [
  { nombre: 'Limón', ph: 2, color: '#E8A33D', nota: 'Muy ácido · ideal para hablar de iones H⁺' },
  { nombre: 'Agua', ph: 7, color: '#5FA8A0', nota: 'Neutra · el punto de referencia de la escala' },
  { nombre: 'Bicarbonato', ph: 9, color: '#7C9FCB', nota: 'Básico · reacciona con los ácidos' },
]

export default function Inicio() {
  const [muestra, setMuestra] = useState(muestras[1])
  const [faq, setFaq] = useState(0)

  return (
    <>
      <section className="hero">
        <div className="hero-grain" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Semillero de investigación · Ciencias Naturales
            </p>
            <h1>
              La ciencia se explora, se experimenta y se <em>construye</em> en comunidad.
            </h1>
            <p className="hero-lead">
              EduCam es la plataforma educativa digital del semillero: tutoriales, materiales,
              laboratorios virtuales, juegos y un espacio para debatir ideas científicas.
            </p>
            <div className="hero-actions">
              <a href="#modulos" className="button button--primary">
                Explorar la plataforma
                <ArrowRight size={18} />
              </a>
              <Link to="/laboratorios" className="button button--ghost">
                <Flask size={18} />
                Entrar a un laboratorio
              </Link>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>🌱</span><span>🔬</span><span>🦋</span><span>💧</span>
              </div>
              <p>
                Diseñado por estudiantes y docentes del semillero.
                <br />
                <strong>Sin registro, sin base de datos: solo curiosidad.</strong>
              </p>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-art-glow" aria-hidden="true" />
            <div className="hero-card hero-card--main">
              <div className="mini-lab">
                <div className="mini-lab-head">
                  <span className="pill pill--soft"><Flask size={14} /> Laboratorio virtual</span>
                  <span className="mini-lab-dot" aria-hidden="true" />
                </div>
                <div className="mini-lab-stage">
                  <div
                    className="mini-beaker"
                    style={{ '--liquid': muestra.color }}
                  >
                    <div className="mini-liquid" />
                    <div className="mini-bubble" />
                    <div className="mini-bubble mini-bubble--2" />
                  </div>
                  <div className="mini-readout">
                    <small>pH observado</small>
                    <strong>{muestra.ph}</strong>
                    <span>{muestra.nombre}</span>
                  </div>
                </div>
                <div className="mini-lab-samples" role="group" aria-label="Elegir sustancia para el laboratorio de pH">
                  {muestras.map((m) => (
                    <button
                      key={m.nombre}
                      type="button"
                      className={m.nombre === muestra.nombre ? 'is-active' : ''}
                      onClick={() => setMuestra(m)}
                      aria-pressed={m.nombre === muestra.nombre}
                    >
                      {m.nombre}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="hero-card hero-card--float hero-card--quiz">
              <span className="float-icon float-icon--sun"><Sparkles size={18} /></span>
              <div>
                <strong>Reto científico</strong>
                <small>6 preguntas · 120 puntos</small>
              </div>
            </div>

            <div className="hero-card hero-card--float hero-card--photo">
              <span className="float-icon float-icon--leaf"><Leaf size={18} /></span>
              <div>
                <strong>Salida de campo</strong>
                <small>Humedal La Conejera</small>
              </div>
            </div>

            <div className="hero-leaf" />
            <div className="hero-leaf hero-leaf--2" />
          </div>
        </div>

        <div className="container">
          <dl className="stats">
            {estadisticas.map((e) => (
              <div key={e.label} className="stat">
                <dt>{e.value}</dt>
                <dd>{e.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="modulos">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Seis formas de aprender</p>
              <h2>Todo lo que encontrarás en EduCam</h2>
            </div>
            <p className="section-head-note">
              Una ruta sencilla e intuitiva: elige un módulo, explora a tu ritmo y vuelve cuando
              quieras.
            </p>
          </div>

          <div className="module-grid">
            {modulos.map((m) => {
              const Icon = iconos[m.icon]
              return (
                <Link to={m.to} key={m.id} className={`module-card module-card--${m.color}`}>
                  <span className="module-icon"><Icon size={24} /></span>
                  <span className="module-kicker">{m.kicker}</span>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <span className="module-link">
                    Explorar
                    <ArrowRight size={16} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--sage" id="enfoque">
        <div className="container enfoque-grid">
          <div className="enfoque-visual">
            <div className="enfoque-photo">
              <span className="enfoque-emoji">🌿</span>
              <span className="enfoque-caption">Semillero EduCam · Encuentro de cierre</span>
            </div>
            <blockquote className="enfoque-quote">
              <Quote size={26} />
              <p>
                “La ciencia no es solo un contenido que se memoriza: es una forma de preguntar,
                probar y conversar sobre el mundo.”
              </p>
              <footer>Equipo del semillero</footer>
            </blockquote>
          </div>

          <div>
            <p className="eyebrow">Nuestro enfoque</p>
            <h2>Aprender haciendo y compartiendo</h2>
            <p className="lead">
              Cada módulo está pensado para que el conocimiento circule: se explora con recursos
              interactivos, se pone a prueba en simulaciones y se discute con otros.
            </p>
            <ul className="pillar-list">
              {pilares.map((p) => {
                const Icon = iconos[p.icon]
                return (
                  <li key={p.title}>
                    <span className="pillar-icon"><Icon size={20} /></span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="nosotros">
        <div className="container about-grid">
          <div className="about-panel">
            <span className="about-badge"><Lightbulb size={20} /> Semillero EduCam</span>
            <h2>Un espacio digital donde la ciencia se construye colectivamente</h2>
            <p>
              EduCam nace en el semillero de investigación para fortalecer el aprendizaje de las
              Ciencias Naturales con experiencias virtuales, recursos descargables y actividades
              colaborativas. Aquí cada pregunta cuenta y cada respuesta se puede mejorar entre
              todos.
            </p>
            <ul className="check-list">
              <li><Check size={18} /> Recursos curados por estudiantes y docentes</li>
              <li><Check size={18} /> Simulaciones seguras para experimentar sin límites</li>
              <li><Check size={18} /> Actividades para el aula, la casa y el campo</li>
            </ul>
            <Link to="/galeria" className="button button--secondary">
              Conoce al semillero
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="about-cards">
            <article className="about-card">
              <Droplet size={22} />
              <h3>Contexto local</h3>
              <p>Ejemplos y datos de ecosistemas colombianos para aprender desde el territorio.</p>
            </article>
            <article className="about-card">
              <Users size={22} />
              <h3>Trabajo colaborativo</h3>
              <p>El foro y los encuentros convierten las dudas en preguntas de investigación.</p>
            </article>
            <article className="about-card">
              <Sparkles size={22} />
              <h3>Aprendizaje activo</h3>
              <p>Cada tutorial termina con un reto o una actividad para poner en práctica.</p>
            </article>
            <article className="about-card about-card--accent">
              <Leaf size={22} />
              <h3>Enfoque ambiental</h3>
              <p>La naturaleza como laboratorio: huerta, agua, clima y biodiversidad.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--sage" id="preguntas">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">Antes de empezar</p>
            <h2>Preguntas frecuentes</h2>
            <p className="lead">
              Todo lo que necesitas saber para recorrer la plataforma con confianza.
            </p>
          </div>
          <div className="faq-list">
            {preguntasFrecuentes.map((item, i) => (
              <div key={item.q} className={`faq-item${faq === i ? ' is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={faq === i}
                  onClick={() => setFaq(faq === i ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <span className="faq-plus" aria-hidden="true">{faq === i ? '−' : '+'}</span>
                </button>
                {faq === i && <p>{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-leaf" aria-hidden="true" />
            <p className="eyebrow eyebrow--light">La ciencia también se conversa</p>
            <h2>¿Tienes una pregunta que aún no tiene respuesta?</h2>
            <p>
              Compártela en el espacio de debate y construyamos juntos una explicación con
              evidencia.
            </p>
            <div className="cta-actions">
              <Link to="/debate" className="button button--light">
                Entrar al debate
                <ArrowRight size={18} />
              </Link>
              <Link to="/juegos" className="button button--outline-light">
                <Game size={18} />
                Jugar y aprender
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
