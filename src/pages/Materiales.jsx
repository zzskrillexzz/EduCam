import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import {
  Search, Download, Book, Check, ArrowRight, Lightbulb,
} from '../components/Icons.jsx'
import { materiales } from '../data/content.js'

const tipos = ['Todos', 'Guía', 'Taller', 'Infografía', 'Artículo']

function descargar(material) {
  const contenido = [
    'EduCam · Semillero de investigación en Ciencias Naturales',
    '========================================================',
    '',
    material.title,
    `Tipo: ${material.type} | Tema: ${material.theme}`,
    '',
    'Descripción',
    '-----------',
    material.description,
    '',
    'Contenido de la versión de demostración',
    '---------------------------------------',
    '1. Pregunta orientadora y objetivos de aprendizaje.',
    '2. Marco conceptual breve con fuentes sugeridas.',
    '3. Actividad guiada para el aula o la casa.',
    '4. Registro de observaciones y preguntas de cierre.',
    '5. Espacio para notas del estudiante.',
    '',
    'Este archivo es un resumen generado por el prototipo EduCam.',
    'En la versión final se descargará el documento completo en PDF.',
  ].join('\n')

  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `educam-${material.id}.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function Materiales() {
  const [tipo, setTipo] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [descargados, setDescargados] = useState([])

  const lista = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return materiales.filter((m) => {
      const coincideTipo = tipo === 'Todos' || m.type === tipo
      const coincideTexto =
        !q ||
        `${m.title} ${m.description} ${m.theme} ${m.type}`.toLowerCase().includes(q)
      return coincideTipo && coincideTexto
    })
  }, [tipo, busqueda])

  const handleDescargar = (m) => {
    descargar(m)
    setDescargados((prev) => (prev.includes(m.id) ? prev : [...prev, m.id]))
  }

  return (
    <>
      <PageHero
        kicker="Materiales de apoyo"
        title="Guías y recursos para llevar la ciencia más allá de la pantalla"
        description="Documentos descargables organizados por temáticas: biología, química, física, ecología y más. Listos para imprimir o trabajar sin conexión."
        tone="bark"
      >
        <span className="pill"><Book size={15} /> {materiales.length} recursos</span>
        <span className="pill"><Download size={15} /> Descarga directa</span>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="materials-toolbar">
            <label className="search-field">
              <Search size={18} />
              <input
                type="search"
                placeholder="Buscar por tema, título o tipo de recurso…"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                aria-label="Buscar materiales"
              />
            </label>
            <div className="chips" role="group" aria-label="Filtrar por tipo de material">
              {tipos.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip${tipo === t ? ' is-active' : ''}`}
                  onClick={() => setTipo(t)}
                  aria-pressed={tipo === t}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <p className="result-count" aria-live="polite">
            {lista.length} {lista.length === 1 ? 'recurso encontrado' : 'recursos encontrados'}
            {tipo !== 'Todos' && ` en ${tipo}`}
          </p>

          {lista.length === 0 ? (
            <div className="empty-state">
              <span aria-hidden="true">🌾</span>
              <h3>No encontramos materiales con esa búsqueda</h3>
              <p>Prueba con otra palabra clave o cambia el filtro de tipo de recurso.</p>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => { setBusqueda(''); setTipo('Todos') }}
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="material-grid">
              {lista.map((m) => (
                <article key={m.id} className="material-card">
                  <div className="material-top">
                    <span className="material-emoji" aria-hidden="true">{m.emoji}</span>
                    <div className="material-badges">
                      <span className="tag">{m.type}</span>
                      <span className="tag tag--soft">{m.theme}</span>
                    </div>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <div className="material-meta">
                    <span>{m.pages} páginas</span>
                    <span>·</span>
                    <span>{m.size}</span>
                  </div>
                  <button
                    type="button"
                    className={`button ${descargados.includes(m.id) ? 'button--secondary' : 'button--primary'} button--sm`}
                    onClick={() => handleDescargar(m)}
                  >
                    {descargados.includes(m.id) ? <Check size={16} /> : <Download size={16} />}
                    {descargados.includes(m.id) ? 'Descargado' : 'Descargar'}
                  </button>
                </article>
              ))}
            </div>
          )}

          <div className="info-strip">
            <Lightbulb size={20} />
            <p>
              <strong>Nota del prototipo:</strong> los botones de descarga generan un resumen en
              texto de cada recurso. En la versión final se conectarán los documentos originales
              en PDF sin necesidad de base de datos.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Sugerencias de uso</p>
              <h2>Cómo incorporar los materiales en clase</h2>
            </div>
            <p className="section-head-note">
              Cada recurso puede usarse de forma individual, en parejas o como insumo para un
              proyecto del semillero.
            </p>
          </div>
          <div className="usage-grid">
            <article className="usage-card">
              <span className="usage-icon">🪴</span>
              <h3>Antes de la clase</h3>
              <p>Activa saberes previos con la pregunta orientadora de la guía.</p>
            </article>
            <article className="usage-card">
              <span className="usage-icon">🔎</span>
              <h3>Durante la experiencia</h3>
              <p>Usa el registro de observaciones para anotar datos y dibujos.</p>
            </article>
            <article className="usage-card">
              <span className="usage-icon">🌻</span>
              <h3>Después</h3>
              <p>Comparte conclusiones en el foro y complementa con un laboratorio virtual.</p>
            </article>
          </div>
          <div className="section-cta">
            <Link to="/laboratorios" className="button button--primary">
              Complementar con un laboratorio
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
