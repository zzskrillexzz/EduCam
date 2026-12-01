import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Modal from '../components/Modal.jsx'
import {
  Play, Clock, Check, ArrowRight, Sparkles, Book, Chat,
} from '../components/Icons.jsx'
import { tutoriales } from '../data/content.js'

export default function Tutoriales() {
  const [categoria, setCategoria] = useState('Todos')
  const [abierto, setAbierto] = useState(null)
  const [vistos, setVistos] = useState([])

  const categorias = useMemo(
    () => ['Todos', ...Array.from(new Set(tutoriales.map((t) => t.category)))],
    [],
  )

  const lista = categoria === 'Todos'
    ? tutoriales
    : tutoriales.filter((t) => t.category === categoria)

  const activo = tutoriales.find((t) => t.id === abierto)
  const esVisto = abierto ? vistos.includes(abierto) : false

  return (
    <>
      <PageHero
        kicker="Tutoriales"
        title="Aprende paso a paso, con video y ejemplos"
        description="Videos explicativos sobre el funcionamiento de la plataforma y contenidos científicos interactivos para acompañar tus clases."
        tone="leaf"
      >
        <span className="pill"><Play size={15} /> 6 tutoriales disponibles</span>
        <span className="pill"><Clock size={15} /> Entre 4 y 9 minutos</span>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <div className="chips" role="group" aria-label="Filtrar tutoriales por categoría">
              {categorias.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip${categoria === c ? ' is-active' : ''}`}
                  onClick={() => setCategoria(c)}
                  aria-pressed={categoria === c}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="toolbar-note">{lista.length} tutoriales</p>
          </div>

          <div className="tutorial-grid">
            {lista.map((t) => (
              <article key={t.id} className="tutorial-card">
                <div className={`tutorial-thumb ${t.tone}`}>
                  <span className="tutorial-emoji" aria-hidden="true">{t.emoji}</span>
                  <span className="tutorial-duration"><Clock size={13} /> {t.duration}</span>
                  {vistos.includes(t.id) && (
                    <span className="tutorial-seen"><Check size={13} /> Visto</span>
                  )}
                  <button
                    type="button"
                    className="tutorial-play"
                    onClick={() => setAbierto(t.id)}
                    aria-label={`Ver el tutorial ${t.title}`}
                  >
                    <Play size={26} />
                  </button>
                </div>
                <div className="tutorial-body">
                  <div className="tutorial-meta">
                    <span className="tag">{t.category}</span>
                    <span className="level">{t.level}</span>
                  </div>
                  <h3>{t.title}</h3>
                  <p>{t.description}</p>
                  <div className="tutorial-foot">
                    <span className="muted">{t.chapters.length} capítulos</span>
                    <button type="button" className="text-link" onClick={() => setAbierto(t.id)}>
                      Ver tutorial
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container tips-grid">
          <div>
            <p className="eyebrow">Cómo aprovecharlos</p>
            <h2>Un tutorial, tres momentos</h2>
          </div>
          <ol className="steps">
            <li>
              <span>01</span>
              <div>
                <h3>Antes de ver</h3>
                <p>Escribe una pregunta que tengas sobre el tema y compártela con tu grupo.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Mientras ves</h3>
                <p>Pausa en los capítulos y anota los datos que te sorprendan o no entiendas.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Después</h3>
                <p>Entra al laboratorio virtual o al debate para aplicar lo aprendido.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <Modal
        open={Boolean(activo)}
        onClose={() => setAbierto(null)}
        title={activo ? activo.title : ''}
        size="lg"
      >
        {activo && (
          <div className="tutorial-modal">
            <div className={`player ${activo.tone}`}>
              <span className="player-emoji" aria-hidden="true">{activo.emoji}</span>
              <div className="player-overlay">
                <span className="pill pill--light"><Sparkles size={14} /> Video demostrativo</span>
                <p>
                  Espacio reservado para el video del tutorial. En la versión final se integrará
                  el reproductor con el material grabado por el semillero.
                </p>
              </div>
            </div>

            <div className="tutorial-modal-meta">
              <span className="tag">{activo.category}</span>
              <span className="muted"><Clock size={15} /> {activo.duration}</span>
              <span className="muted">{activo.level}</span>
            </div>

            <p>{activo.description}</p>

            <h3 className="modal-subtitle">Capítulos</h3>
            <ol className="chapter-list">
              {activo.chapters.map((c, i) => (
                <li key={c}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {c}
                </li>
              ))}
            </ol>

            <div className="modal-actions">
              <button
                type="button"
                className={esVisto ? 'button button--secondary' : 'button button--primary'}
                onClick={() =>
                  setVistos((prev) =>
                    prev.includes(activo.id)
                      ? prev.filter((id) => id !== activo.id)
                      : [...prev, activo.id],
                  )
                }
              >
                <Check size={18} />
                {esVisto ? 'Marcado como visto' : 'Marcar como visto'}
              </button>
              <Link to="/laboratorios" className="button button--ghost">
                Ir al laboratorio
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="modal-links">
              <Link to="/materiales"><Book size={16} /> Descargar material relacionado</Link>
              <Link to="/debate"><Chat size={16} /> Llevar una pregunta al debate</Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
