import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Modal from '../components/Modal.jsx'
import { Camera, ArrowRight, Heart, MapPin, Users, Sparkles } from '../components/Icons.jsx'
import { fotos } from '../data/content.js'

export default function Galeria() {
  const [indice, setIndice] = useState(-1)
  const [favoritas, setFavoritas] = useState([])

  const abierta = indice >= 0 ? fotos[indice] : null

  useEffect(() => {
    if (indice < 0) return undefined
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIndice((i) => (i + 1) % fotos.length)
      if (e.key === 'ArrowLeft') setIndice((i) => (i - 1 + fotos.length) % fotos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [indice])

  const toggleFavorita = (id) => {
    setFavoritas((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  return (
    <>
      <PageHero
        kicker="Fotos grupales"
        title="Los rostros y los momentos detrás de la ciencia"
        description="Galería de las experiencias, salidas de campo y encuentros del semillero EduCam. Cada imagen guarda una pregunta que empezó a investigarse."
        tone="sun"
      >
        <span className="pill"><Camera size={15} /> {fotos.length} recuerdos</span>
        <span className="pill"><Users size={15} /> Semilleristas en acción</span>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Álbum del semillero</p>
              <h2>Momentos que se volvieron proyectos</h2>
            </div>
            <p className="section-head-note">
              Haz clic en una foto para verla en grande. Usa las flechas del teclado para
              recorrer el álbum.
            </p>
          </div>

          <div className="gallery-grid">
            {fotos.map((f, i) => (
              <button
                type="button"
                key={f.id}
                className={`gallery-item ${f.tone} ${f.span ? `gallery-item--${f.span}` : ''}`}
                onClick={() => setIndice(i)}
                aria-label={`Abrir foto: ${f.title}`}
              >
                <span className="gallery-emoji" aria-hidden="true">{f.emoji}</span>
                <span className="gallery-shade" aria-hidden="true" />
                <span className="gallery-caption">
                  <strong>{f.title}</strong>
                  <small><MapPin size={12} /> {f.place} · {f.date}</small>
                </span>
                {favoritas.includes(f.id) && (
                  <span className="gallery-fav" aria-label="Marcada como favorita">
                    <Heart size={14} />
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="info-strip">
            <Sparkles size={20} />
            <p>
              <strong>Nota del prototipo:</strong> las imágenes son marcadores de posición. En la
              versión final se cargarán las fotografías autorizadas por los integrantes del
              semillero.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <div className="gallery-cta">
            <div>
              <p className="eyebrow">¿Hiciste parte de estas experiencias?</p>
              <h2>Comparte tu pregunta y sigue la conversación</h2>
              <p className="lead">
                Las fotos recuerdan lo que vivimos; el foro guarda lo que aprendimos y lo que aún
                queremos investigar.
              </p>
            </div>
            <div className="gallery-cta-actions">
              <Link to="/debate" className="button button--primary">
                Ir al espacio de debate
                <ArrowRight size={16} />
              </Link>
              <Link to="/tutoriales" className="button button--ghost">
                Ver tutoriales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Modal open={Boolean(abierta)} onClose={() => setIndice(-1)} title={abierta ? abierta.title : ''} size="lg">
        {abierta && (
          <div className="lightbox">
            <div className={`lightbox-frame ${abierta.tone}`}>
              <span aria-hidden="true">{abierta.emoji}</span>
              <small>Imagen de demostración</small>
            </div>
            <div className="lightbox-meta">
              <div>
                <p className="lightbox-place"><MapPin size={15} /> {abierta.place} · {abierta.date}</p>
                <p>{abierta.alt}</p>
              </div>
              <button
                type="button"
                className={`button button--sm ${favoritas.includes(abierta.id) ? 'button--secondary' : 'button--ghost'}`}
                onClick={() => toggleFavorita(abierta.id)}
              >
                <Heart size={16} />
                {favoritas.includes(abierta.id) ? 'En favoritas' : 'Guardar favorita'}
              </button>
            </div>
            <div className="lightbox-nav">
              <button
                type="button"
                className="button button--ghost button--sm"
                onClick={() => setIndice((i) => (i - 1 + fotos.length) % fotos.length)}
              >
                ← Anterior
              </button>
              <span className="muted">{indice + 1} de {fotos.length}</span>
              <button
                type="button"
                className="button button--ghost button--sm"
                onClick={() => setIndice((i) => (i + 1) % fotos.length)}
              >
                Siguiente →
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
