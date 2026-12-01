import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import {
  Game, Sparkles, Check, Close, Rotate, Award, ArrowRight, Users, Lightbulb,
} from '../components/Icons.jsx'
import { preguntas, parejas } from '../data/content.js'

const letras = ['A', 'B', 'C', 'D']

function Reto() {
  const [indice, setIndice] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [terminado, setTerminado] = useState(false)
  const resultadoRef = useRef(null)

  useEffect(() => {
    if (terminado && resultadoRef.current) {
      resultadoRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [terminado])

  const pregunta = preguntas[indice]
  const esCorrecta = seleccion === pregunta.correct

  const elegir = (i) => {
    if (seleccion !== null) return
    setSeleccion(i)
    if (i === pregunta.correct) setAciertos((a) => a + 1)
  }

  const siguiente = () => {
    if (indice + 1 >= preguntas.length) {
      setTerminado(true)
      return
    }
    setIndice((i) => i + 1)
    setSeleccion(null)
  }

  const reiniciar = () => {
    setIndice(0)
    setSeleccion(null)
    setAciertos(0)
    setTerminado(false)
  }

  if (terminado) {
    const porcentaje = Math.round((aciertos / preguntas.length) * 100)
    const mensaje = porcentaje >= 85
      ? '¡Excelente! Dominas estos conceptos y puedes explicarlos a otros.'
      : porcentaje >= 60
        ? '¡Muy bien! Repasa las preguntas falladas y vuelve a intentarlo.'
        : 'Buen comienzo: cada error es una pista para seguir investigando.'
    return (
      <div className="quiz-result" ref={resultadoRef}>
        <span className="quiz-result-icon"><Award size={40} /></span>
        <p className="eyebrow">Reto completado</p>
        <h3>{aciertos} de {preguntas.length} respuestas correctas</h3>
        <div className="score-ring" style={{ '--score': `${porcentaje}%` }}>
          <strong>{porcentaje}%</strong>
          <span>de acierto</span>
        </div>
        <p className="lead">{mensaje}</p>
        <div className="quiz-result-actions">
          <button type="button" className="button button--primary" onClick={reiniciar}>
            <Rotate size={17} />
            Intentar de nuevo
          </button>
          <Link to="/laboratorios" className="button button--ghost">
            Practicar en el laboratorio
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz">
      <div className="quiz-progress">
        <div className="quiz-progress-head">
          <span>Pregunta {indice + 1} de {preguntas.length}</span>
          <span className="quiz-score"><Sparkles size={15} /> {aciertos * 20} pts</span>
        </div>
        <div className="progress-track">
          <span style={{ width: `${((indice + (seleccion !== null ? 1 : 0)) / preguntas.length) * 100}%` }} />
        </div>
      </div>

      <h3 className="quiz-question">{pregunta.question}</h3>

      <div className="quiz-options" role="group" aria-label="Opciones de respuesta">
        {pregunta.options.map((op, i) => {
          let estado = ''
          if (seleccion !== null) {
            if (i === pregunta.correct) estado = 'is-correct'
            else if (i === seleccion) estado = 'is-wrong'
            else estado = 'is-dim'
          }
          return (
            <button
              key={op}
              type="button"
              className={`quiz-option ${estado}`}
              onClick={() => elegir(i)}
              disabled={seleccion !== null}
            >
              <span className="quiz-letter">{letras[i]}</span>
              <span>{op}</span>
              {estado === 'is-correct' && <Check size={18} />}
              {estado === 'is-wrong' && <Close size={18} />}
            </button>
          )
        })}
      </div>

      {seleccion !== null && (
        <div className={`quiz-feedback ${esCorrecta ? 'is-correct' : 'is-wrong'}`} role="status">
          <strong>{esCorrecta ? '¡Correcto!' : 'Casi. Revisa esta idea:'}</strong>
          <p>{pregunta.explanation}</p>
          <button type="button" className="button button--primary button--sm" onClick={siguiente}>
            {indice + 1 === preguntas.length ? 'Ver resultado' : 'Siguiente pregunta'}
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  )
}

function barajar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

function Memoria() {
  const [version, setVersion] = useState(0)
  const cartas = useMemo(
    () => barajar([...parejas, ...parejas]).map((emoji, i) => ({ emoji, id: i })),
    [version],
  )
  const [volteadas, setVolteadas] = useState([])
  const [encontradas, setEncontradas] = useState([])
  const [movimientos, setMovimientos] = useState(0)

  const ganado = encontradas.length === parejas.length

  useEffect(() => {
    if (volteadas.length !== 2) return undefined
    const [a, b] = volteadas
    const t = window.setTimeout(() => {
      if (cartas[a].emoji === cartas[b].emoji) {
        setEncontradas((prev) =>
          prev.includes(cartas[a].emoji) ? prev : [...prev, cartas[a].emoji],
        )
      }
      setVolteadas([])
    }, 650)
    return () => window.clearTimeout(t)
  }, [volteadas, cartas])

  const voltear = (i) => {
    if (volteadas.length === 2) return
    if (volteadas.includes(i)) return
    if (encontradas.includes(cartas[i].emoji)) return
    setVolteadas((prev) => (prev.length === 1 ? [...prev, i] : [i]))
    if (volteadas.length === 1) setMovimientos((m) => m + 1)
  }

  const reiniciar = () => {
    setVersion((v) => v + 1)
    setVolteadas([])
    setEncontradas([])
    setMovimientos(0)
  }

  return (
    <div className="memory">
      <div className="memory-head">
        <div>
          <span className="tag tag--soft">Parejas de la naturaleza</span>
          <h3>Encuentra los seis pares</h3>
          <p className="muted">Voltea dos cartas por turno. Mientras menos movimientos, mejor.</p>
        </div>
        <div className="memory-stats">
          <span><strong>{encontradas.length}</strong>/6 pares</span>
          <span><strong>{movimientos}</strong> movimientos</span>
        </div>
      </div>

      <div className="memory-grid" aria-label="Tablero de memoria">
        {cartas.map((carta, i) => {
          const visible = volteadas.includes(i) || encontradas.includes(carta.emoji)
          return (
            <button
              key={carta.id}
              type="button"
              className={`memory-card${visible ? ' is-visible' : ''}${encontradas.includes(carta.emoji) ? ' is-matched' : ''}`}
              onClick={() => voltear(i)}
              aria-label={visible ? `Carta ${carta.emoji}` : 'Carta oculta'}
              aria-pressed={visible}
            >
              <span className="memory-front" aria-hidden="true">🌿</span>
              <span className="memory-back" aria-hidden="true">{carta.emoji}</span>
            </button>
          )
        })}
      </div>

      {ganado && (
        <div className="memory-win" role="status">
          <Award size={22} />
          <div>
            <strong>¡Completaste el tablero en {movimientos} movimientos!</strong>
            <p>La memoria también se entrena observando patrones en la naturaleza.</p>
          </div>
          <button type="button" className="button button--secondary button--sm" onClick={reiniciar}>
            <Rotate size={16} />
            Jugar otra vez
          </button>
        </div>
      )}

      {!ganado && (
        <button type="button" className="button button--ghost button--sm memory-reset" onClick={reiniciar}>
          <Rotate size={16} />
          Reiniciar tablero
        </button>
      )}
    </div>
  )
}

export default function Juegos() {
  const [juego, setJuego] = useState('reto')

  return (
    <>
      <PageHero
        kicker="Juegos pedagógicos online"
        title="Aprender ciencia también puede ser un juego"
        description="Actividades lúdicas para reforzar lo aprendido: pon a prueba tus ideas, entrena la memoria y comparte tus resultados con el semillero."
        tone="sage"
      >
        <span className="pill"><Game size={15} /> 2 juegos disponibles</span>
        <span className="pill"><Sparkles size={15} /> Aprendizaje activo</span>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="game-tabs" role="tablist" aria-label="Seleccionar juego">
            <button
              type="button"
              role="tab"
              aria-selected={juego === 'reto'}
              className={`game-tab${juego === 'reto' ? ' is-active' : ''}`}
              onClick={() => setJuego('reto')}
            >
              <span className="game-tab-icon">🧠</span>
              <span>
                <strong>Reto científico</strong>
                <small>6 preguntas de Ciencias Naturales</small>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={juego === 'memoria'}
              className={`game-tab${juego === 'memoria' ? ' is-active' : ''}`}
              onClick={() => setJuego('memoria')}
            >
              <span className="game-tab-icon">🌿</span>
              <span>
                <strong>Parejas de la naturaleza</strong>
                <small>Memoria visual · 6 pares</small>
              </span>
            </button>
          </div>

          <div className="game-panel">
            {juego === 'reto' ? <Reto /> : <Memoria />}
          </div>

          <div className="game-benefits">
            <article>
              <Lightbulb size={22} />
              <h3>Refuerza conceptos</h3>
              <p>Cada respuesta incluye una explicación breve para aprender del error.</p>
            </article>
            <article>
              <Sparkles size={22} />
              <h3>Motiva la práctica</h3>
              <p>Puntos, progreso y logros convierten el repaso en un reto alcanzable.</p>
            </article>
            <article>
              <Users size={22} />
              <h3>Genera conversación</h3>
              <p>Comparte tus resultados y las preguntas que surjan en el espacio de debate.</p>
            </article>
          </div>

          <div className="cta-inline">
            <div>
              <h3>¿Quieres proponer un nuevo juego?</h3>
              <p>El semillero diseña las actividades: tu idea puede ser la próxima.</p>
            </div>
            <Link to="/debate" className="button button--primary">
              Proponer en el debate
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
