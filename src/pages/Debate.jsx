import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Modal from '../components/Modal.jsx'
import {
  Chat, Heart, Send, Check, Users, Lightbulb, Sparkles, ArrowRight,
} from '../components/Icons.jsx'
import { hilos } from '../data/content.js'

const normas = [
  'Argumenta con evidencia: cita tus fuentes o los datos que observaste.',
  'Escucha antes de responder y pregunta cuando algo no esté claro.',
  'Respeta las ideas de los demás; las discrepancias hacen crecer la ciencia.',
  'Cuida los datos personales propios y de tus compañeros.',
]

function iniciales(nombre) {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

const categoriasColor = {
  Ecología: 'green',
  Proyectos: 'blue',
  Química: 'amber',
  Semillero: 'violet',
}

export default function Debate() {
  const [temas, setTemas] = useState(hilos)
  const [categoria, setCategoria] = useState('Todos')
  const [abierto, setAbierto] = useState(hilos[0].id)
  const [borradores, setBorradores] = useState({})
  const [gustados, setGustados] = useState([])
  const [nuevoAbierto, setNuevoAbierto] = useState(false)
  const [aviso, setAviso] = useState('')
  const [form, setForm] = useState({ nombre: '', rol: '', categoria: 'Ecología', titulo: '', mensaje: '' })

  const categorias = useMemo(
    () => ['Todos', ...Array.from(new Set(temas.map((t) => t.category)))],
    [temas],
  )

  const visibles = categoria === 'Todos' ? temas : temas.filter((t) => t.category === categoria)

  const darLike = (id) => {
    if (gustados.includes(id)) return
    setGustados((prev) => [...prev, id])
    setTemas((prev) => prev.map((t) => (t.id === id ? { ...t, likes: t.likes + 1 } : t)))
  }

  const responder = (id, e) => {
    e.preventDefault()
    const texto = (borradores[id] || '').trim()
    if (!texto) return
    setTemas((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              replies: [
                ...t.replies,
                {
                  author: 'Tú',
                  role: 'Semillerista',
                  date: 'Ahora',
                  text: texto,
                },
              ],
            }
          : t,
      ),
    )
    setBorradores((prev) => ({ ...prev, [id]: '' }))
    setAviso('Tu respuesta quedó publicada en esta sesión del prototipo.')
    window.setTimeout(() => setAviso(''), 4000)
  }

  const crearTema = (e) => {
    e.preventDefault()
    if (!form.titulo.trim() || !form.mensaje.trim()) return
    const nuevo = {
      id: `nuevo-${Date.now()}`,
      title: form.titulo.trim(),
      category: form.categoria,
      author: form.nombre.trim() || 'Visitante',
      role: form.rol.trim() || 'Semillerista',
      date: 'Ahora',
      body: form.mensaje.trim(),
      likes: 0,
      replies: [],
    }
    setTemas((prev) => [nuevo, ...prev])
    setCategoria('Todos')
    setAbierto(nuevo.id)
    setNuevoAbierto(false)
    setForm({ nombre: '', rol: '', categoria: 'Ecología', titulo: '', mensaje: '' })
    setAviso('Tu tema se publicó en esta sesión del prototipo.')
    window.setTimeout(() => setAviso(''), 4000)
  }

  return (
    <>
      <PageHero
        kicker="Espacio de debate"
        title="Las buenas preguntas también son ciencia"
        description="Un foro para compartir ideas, opiniones y conocimientos científicos. Contrasta puntos de vista, cita evidencia y construye explicaciones con otros."
        tone="moss"
      >
        <span className="pill"><Chat size={15} /> {temas.length} conversaciones</span>
        <span className="pill"><Users size={15} /> Abierto a estudiantes y docentes</span>
      </PageHero>

      <section className="section">
        <div className="container debate-layout">
          <div className="debate-main">
            <div className="debate-toolbar">
              <div className="chips" role="group" aria-label="Filtrar conversaciones por categoría">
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
              <button type="button" className="button button--primary button--sm" onClick={() => setNuevoAbierto(true)}>
                <Sparkles size={16} />
                Nuevo tema
              </button>
            </div>

            {aviso && (
              <div className="toast" role="status">
                <Check size={18} />
                {aviso}
              </div>
            )}

            <div className="thread-list">
              {visibles.map((t) => {
                const expandido = abierto === t.id
                return (
                  <article key={t.id} className={`thread${expandido ? ' is-open' : ''}`}>
                    <div className="thread-head">
                      <div className="thread-author">
                        <span className="avatar">{iniciales(t.author)}</span>
                        <div>
                          <strong>{t.author}</strong>
                          <small>{t.role} · {t.date}</small>
                        </div>
                      </div>
                      <span className={`tag tag--${categoriasColor[t.category] || 'soft'}`}>{t.category}</span>
                    </div>

                    <h3>
                      <button
                        type="button"
                        onClick={() => setAbierto(expandido ? null : t.id)}
                        aria-expanded={expandido}
                      >
                        {t.title}
                      </button>
                    </h3>
                    <p className="thread-body">{t.body}</p>

                    <div className="thread-actions">
                      <button
                        type="button"
                        className={`like-button${gustados.includes(t.id) ? ' is-liked' : ''}`}
                        onClick={() => darLike(t.id)}
                        aria-pressed={gustados.includes(t.id)}
                        aria-label={`Me gusta esta publicación (${t.likes})`}
                      >
                        <Heart size={16} />
                        {t.likes}
                      </button>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => setAbierto(expandido ? null : t.id)}
                        aria-expanded={expandido}
                      >
                        <Chat size={16} />
                        {t.replies.length} {t.replies.length === 1 ? 'respuesta' : 'respuestas'}
                      </button>
                      <span className="thread-more">
                        {expandido ? 'Ocultar conversación' : 'Leer y responder'}
                      </span>
                    </div>

                    {expandido && (
                      <div className="thread-replies">
                        {t.replies.length === 0 && (
                          <p className="replies-empty">
                            Aún no hay respuestas. Sé la primera persona en aportar a esta
                            conversación.
                          </p>
                        )}
                        {t.replies.map((r, i) => (
                          <div key={`${r.author}-${i}`} className="reply">
                            <span className="avatar avatar--sm">{iniciales(r.author)}</span>
                            <div>
                              <div className="reply-head">
                                <strong>{r.author}</strong>
                                <span>{r.role} · {r.date}</span>
                              </div>
                              <p>{r.text}</p>
                            </div>
                          </div>
                        ))}

                        <form className="reply-form" onSubmit={(e) => responder(t.id, e)}>
                          <label className="sr-only" htmlFor={`reply-${t.id}`}>Escribe tu respuesta</label>
                          <textarea
                            id={`reply-${t.id}`}
                            rows="2"
                            placeholder="Aporta tu idea, una evidencia o una nueva pregunta…"
                            value={borradores[t.id] || ''}
                            onChange={(e) => setBorradores((prev) => ({ ...prev, [t.id]: e.target.value }))}
                          />
                          <button type="submit" className="button button--primary button--sm" disabled={!(borradores[t.id] || '').trim()}>
                            <Send size={15} />
                            Responder
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <div className="info-strip">
              <Lightbulb size={20} />
              <p>
                <strong>Prototipo sin base de datos:</strong> los temas y respuestas que agregues
                se conservan únicamente mientras esta página permanezca abierta. Al recargar, la
                conversación vuelve a su estado inicial.
              </p>
            </div>
          </div>

          <aside className="debate-side">
            <div className="side-card">
              <Users size={20} />
              <h3>Normas de participación</h3>
              <ul className="rule-list">
                {normas.map((n) => (
                  <li key={n}><Check size={15} /> {n}</li>
                ))}
              </ul>
            </div>

            <div className="side-card">
              <h3>Categorías</h3>
              <ul className="category-list">
                {categorias.slice(1).map((c) => (
                  <li key={c}>
                    <button type="button" onClick={() => setCategoria(c)}>
                      <span className={`dot dot--${categoriasColor[c] || 'soft'}`} />
                      {c}
                      <span className="category-count">
                        {temas.filter((t) => t.category === c).length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="side-card side-card--accent">
              <Lightbulb size={20} />
              <h3>Una buena pregunta…</h3>
              <p>
                Es específica, se puede investigar y admite más de una respuesta. Empieza con
                “¿Qué pasaría si…?” o “¿Cómo podemos saber que…?”.
              </p>
              <button type="button" className="text-link" onClick={() => setNuevoAbierto(true)}>
                Plantear mi pregunta
                <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </section>

      <Modal open={nuevoAbierto} onClose={() => setNuevoAbierto(false)} title="Nuevo tema de debate" size="md">
        <form className="topic-form" onSubmit={crearTema}>
          <div className="form-row">
            <label>
              <span>Tu nombre</span>
              <input
                type="text"
                placeholder="Ej.: Ana Martínez"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </label>
            <label>
              <span>Curso o rol</span>
              <input
                type="text"
                placeholder="Ej.: Grado 9.º"
                value={form.rol}
                onChange={(e) => setForm({ ...form, rol: e.target.value })}
              />
            </label>
          </div>
          <label>
            <span>Categoría</span>
            <select
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            >
              {['Ecología', 'Proyectos', 'Química', 'Semillero'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Título de la pregunta <em>*</em></span>
            <input
              type="text"
              required
              placeholder="Una pregunta clara y específica"
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            />
          </label>
          <label>
            <span>Tu mensaje <em>*</em></span>
            <textarea
              rows="4"
              required
              placeholder="Contexto, observaciones y qué te gustaría discutir…"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            />
          </label>
          <div className="modal-actions">
            <button type="submit" className="button button--primary">
              <Send size={16} />
              Publicar tema
            </button>
            <button type="button" className="button button--ghost" onClick={() => setNuevoAbierto(false)}>
              Cancelar
            </button>
          </div>
          <p className="form-note">
            Publicación de demostración: el tema se agrega a la lista solo en esta sesión.
          </p>
        </form>
      </Modal>
    </>
  )
}
