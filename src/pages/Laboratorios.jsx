import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import {
  Flask, Leaf, Bulb, Rotate, ArrowRight, Check, Droplet, Sun, Lightbulb, Chat,
} from '../components/Icons.jsx'
import { laboratorios } from '../data/content.js'

const iconos = { flask: Flask, leaf: Leaf, bulb: Bulb }

const paradasPh = [
  { ph: 0, color: [209, 73, 91] },
  { ph: 3, color: [232, 132, 60] },
  { ph: 5, color: [233, 196, 106] },
  { ph: 7, color: [127, 176, 105] },
  { ph: 9, color: [74, 155, 181] },
  { ph: 12, color: [69, 105, 166] },
  { ph: 14, color: [107, 78, 155] },
]

function colorPh(ph) {
  for (let i = 0; i < paradasPh.length - 1; i += 1) {
    const a = paradasPh[i]
    const b = paradasPh[i + 1]
    if (ph >= a.ph && ph <= b.ph) {
      const t = (ph - a.ph) / (b.ph - a.ph)
      const c = a.color.map((v, j) => Math.round(v + (b.color[j] - v) * t))
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`
    }
  }
  return 'rgb(127, 176, 105)'
}

function clasificarPh(ph) {
  if (ph <= 2) return 'Ácido fuerte'
  if (ph < 7) return 'Ácido'
  if (ph === 7) return 'Neutro'
  if (ph < 12) return 'Básico'
  return 'Básico fuerte'
}

const sustancias = [
  { nombre: 'Jugo de limón', ph: 2, emoji: '🍋' },
  { nombre: 'Vinagre', ph: 3, emoji: '🧴' },
  { nombre: 'Agua potable', ph: 7, emoji: '💧' },
  { nombre: 'Bicarbonato', ph: 9, emoji: '🥄' },
  { nombre: 'Jabón', ph: 10, emoji: '🧼' },
]

function LabPh() {
  const [ph, setPh] = useState(7)
  const color = colorPh(ph)

  return (
    <div className="sim sim--ph">
      <div className="sim-stage">
        <div className="beaker-wrap">
          <div className="beaker">
            <div className="beaker-liquid" style={{ background: color, height: `${55 + (ph / 14) * 25}%` }} />
            <div className="beaker-shine" />
            <div className="beaker-mark beaker-mark--1" />
            <div className="beaker-mark beaker-mark--2" />
            <div className="beaker-mark beaker-mark--3" />
          </div>
          <div className="ph-strip" style={{ '--strip-color': color }}>
            <span>Indicador</span>
          </div>
        </div>
        <div className="sim-readout">
          <span className="readout-label">pH de la disolución</span>
          <strong style={{ color }}>{ph}</strong>
          <span className="readout-status">{clasificarPh(ph)}</span>
          <p>
            {ph < 7 && 'Hay más iones H⁺ que iones OH⁻. Piensa en el limón o el vinagre.'}
            {ph === 7 && 'La concentración de H⁺ y OH⁻ está equilibrada, como en el agua pura.'}
            {ph > 7 && 'Hay más iones OH⁻ que H⁺. Piensa en el bicarbonato o el jabón.'}
          </p>
        </div>
      </div>

      <div className="sim-controls">
        <label className="range-field">
          <span>Ajusta el pH con el gotero</span>
          <input
            type="range"
            min="0"
            max="14"
            value={ph}
            onChange={(e) => setPh(Number(e.target.value))}
            aria-label="Nivel de pH"
          />
          <div className="range-legend">
            <span>Ácido</span><span>Neutro</span><span>Básico</span>
          </div>
        </label>

        <div className="substance-row">
          {sustancias.map((s) => (
            <button
              key={s.nombre}
              type="button"
              className={`substance${ph === s.ph ? ' is-active' : ''}`}
              onClick={() => setPh(s.ph)}
            >
              <span aria-hidden="true">{s.emoji}</span>
              {s.nombre}
            </button>
          ))}
        </div>

        <div className="hint">
          <Lightbulb size={18} />
          <p>
            <strong>Reto:</strong> compara el pH del limón (2) con el del jabón (10). ¿Cuántas
            veces más concentración de H⁺ tiene el limón? Recuerda que la escala es logarítmica.
          </p>
        </div>
      </div>
    </div>
  )
}

function LabFotosintesis() {
  const [luz, setLuz] = useState(70)
  const [agua, setAgua] = useState(60)

  const crecimiento = Math.round(luz * 0.55 + agua * 0.45)
  const estado = crecimiento < 35
    ? { titulo: 'La planta apenas crece', detalle: 'Falta energía o agua para sostener la fotosíntesis.' }
    : crecimiento < 70
      ? { titulo: 'Crecimiento moderado', detalle: 'Hay luz y agua suficientes, pero aún puede mejorar.' }
      : { titulo: 'Fotosíntesis a buen ritmo', detalle: 'La planta produce bastante oxígeno y glucosa.' }

  return (
    <div className="sim sim--planta">
      <div className="sim-stage plant-stage" style={{ '--growth': 0.6 + crecimiento / 160 }}>
        <div className="sun-glow" style={{ opacity: 0.2 + luz / 130 }} aria-hidden="true" />
        <div className="plant">
          <div className="plant-stem" />
          <span className="plant-leaf plant-leaf--l" />
          <span className="plant-leaf plant-leaf--r" />
          <span className="plant-leaf plant-leaf--l2" />
          <span className="plant-leaf plant-leaf--r2" />
          <span className="plant-flower">🌼</span>
        </div>
        <div className="soil" />
        <div className="bubbles" style={{ opacity: crecimiento / 100 }} aria-hidden="true">
          {[1, 2, 3, 4, 5].map((i) => <span key={i} style={{ animationDelay: `${i * 0.5}s` }} />)}
        </div>
      </div>

      <div className="sim-controls">
        <div className="sim-readout sim-readout--row">
          <div>
            <span className="readout-label">Crecimiento estimado</span>
            <strong style={{ color: '#2D6A4F' }}>{crecimiento}%</strong>
          </div>
          <div className="plant-status">
            <strong>{estado.titulo}</strong>
            <p>{estado.detalle}</p>
          </div>
        </div>

        <label className="range-field range-field--sun">
          <span><Sun size={17} /> Luz disponible · {luz}%</span>
          <input
            type="range" min="0" max="100" value={luz}
            onChange={(e) => setLuz(Number(e.target.value))}
            aria-label="Luz disponible"
          />
        </label>
        <label className="range-field range-field--water">
          <span><Droplet size={17} /> Agua disponible · {agua}%</span>
          <input
            type="range" min="0" max="100" value={agua}
            onChange={(e) => setAgua(Number(e.target.value))}
            aria-label="Agua disponible"
          />
        </label>

        <div className="formula">
          <span>6 CO₂</span> + <span>6 H₂O</span> + <span>luz</span> → <span>C₆H₁₂O₆</span> + <span>6 O₂</span>
        </div>

        <div className="hint">
          <Lightbulb size={18} />
          <p>
            <strong>Reto:</strong> baja la luz a 10% manteniendo el agua alta. ¿Qué le falta a la
            planta aunque esté bien regada?
          </p>
        </div>
      </div>
    </div>
  )
}

function LabCircuito() {
  const [encendido, setEncendido] = useState(true)
  const [baterias, setBaterias] = useState(2)

  const brillo = encendido ? 0.35 + baterias * 0.22 : 0
  const corriente = encendido ? baterias : 0

  return (
    <div className="sim sim--circuito">
      <div className="sim-stage circuit-stage">
        <svg viewBox="0 0 460 280" className={`circuit${encendido ? ' is-on' : ''}`} role="img" aria-label={encendido ? 'Circuito cerrado con bombillas encendidas' : 'Circuito abierto con bombillas apagadas'}>
          {/* Camino del circuito: arriba a la izquierda → abajo → interruptor → resto */}
          <path d="M210 60 H60 V230 H150" className="wire" />
          <path d="M270 60 H400 V230 H200" className="wire" />

          <g className="battery">
            <line x1="210" y1="60" x2="230" y2="60" className="wire" />
            <line x1="246" y1="60" x2="270" y2="60" className="wire" />
            <line x1="230" y1="38" x2="230" y2="82" className="battery-long" />
            <line x1="246" y1="46" x2="246" y2="74" className="battery-short" />
            <text x="240" y="104" className="circuit-label" textAnchor="middle">{baterias} {baterias === 1 ? 'pila' : 'pilas'}</text>
          </g>

          <g className="switch">
            <circle cx="150" cy="230" r="5" className="node" />
            <circle cx="200" cy="230" r="5" className="node" />
            <line
              x1="200" y1="230" x2={encendido ? 150 : 162} y2={encendido ? 230 : 196}
              className="switch-arm"
            />
            <text x="175" y="258" className="circuit-label" textAnchor="middle">{encendido ? 'cerrado' : 'abierto'}</text>
          </g>

          <g className="bulbs">
            <circle cx="400" cy="115" r="20" className="bulb" style={{ '--glow': brillo }} />
            <circle cx="400" cy="115" r="7" className="bulb-filament" />
            <path d="M393 108l14 14M407 108l-14 14" className="bulb-x" />
            <text x="372" y="119" className="circuit-label" textAnchor="end">bombilla 1</text>

            <circle cx="400" cy="175" r="20" className="bulb" style={{ '--glow': brillo }} />
            <circle cx="400" cy="175" r="7" className="bulb-filament" />
            <path d="M393 168l14 14M407 168l-14 14" className="bulb-x" />
            <text x="372" y="179" className="circuit-label" textAnchor="end">bombilla 2</text>
          </g>
        </svg>

        <div className="circuit-readout">
          <span className={`pill ${encendido ? 'pill--on' : 'pill--off'}`}>
            {encendido ? 'Circuito cerrado · hay corriente' : 'Circuito abierto · no hay corriente'}
          </span>
          <span className="muted">Intensidad relativa: {corriente}/3</span>
        </div>
      </div>

      <div className="sim-controls">
        <div className="switch-control">
          <div>
            <strong>Interruptor</strong>
            <p>{encendido ? 'La corriente puede circular por todo el circuito.' : 'El camino de la corriente está interrumpido.'}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={encendido}
            className={`toggle${encendido ? ' is-on' : ''}`}
            onClick={() => setEncendido((v) => !v)}
            aria-label="Encender o apagar el circuito"
          >
            <span />
          </button>
        </div>

        <label className="range-field">
          <span>Baterías conectadas en serie · {baterias}</span>
          <input
            type="range" min="1" max="3" value={baterias}
            onChange={(e) => setBaterias(Number(e.target.value))}
            aria-label="Cantidad de baterías"
          />
          <div className="range-legend"><span>1 pila</span><span>2 pilas</span><span>3 pilas</span></div>
        </label>

        <div className="hint">
          <Lightbulb size={18} />
          <p>
            <strong>Reto:</strong> apaga el interruptor y explica por qué se apagan las dos
            bombillas aunque solo se abrió un punto del circuito.
          </p>
        </div>
      </div>
    </div>
  )
}

const simuladores = {
  ph: LabPh,
  fotosintesis: LabFotosintesis,
  circuito: LabCircuito,
}

export default function Laboratorios() {
  const [activo, setActivo] = useState('ph')
  const [version, setVersion] = useState(0)
  const [observacion, setObservacion] = useState('')
  const [registros, setRegistros] = useState([])

  const lab = laboratorios.find((l) => l.id === activo)
  const Sim = simuladores[activo]
  const Icon = iconos[lab.icon]

  const guardar = (e) => {
    e.preventDefault()
    const texto = observacion.trim()
    if (!texto) return
    setRegistros((prev) => [
      { id: Date.now(), texto, hora: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }) },
      ...prev,
    ])
    setObservacion('')
  }

  return (
    <>
      <PageHero
        kicker="Laboratorios virtuales"
        title="Experimenta, equivócate y vuelve a intentarlo"
        description="Simulaciones seguras para explorar fenómenos científicos cuantas veces quieras. Ajusta variables, observa resultados y anota tus conclusiones."
        tone="water"
      >
        <span className="pill"><Flask size={15} /> 3 simulaciones</span>
        <span className="pill"><Check size={15} /> Sin materiales peligrosos</span>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="lab-tabs" role="tablist" aria-label="Seleccionar laboratorio virtual">
            {laboratorios.map((l) => {
              const LabIcon = iconos[l.icon]
              return (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={activo === l.id}
                  className={`lab-tab${activo === l.id ? ' is-active' : ''}`}
                  onClick={() => setActivo(l.id)}
                >
                  <span className="lab-tab-icon"><LabIcon size={20} /></span>
                  <span>
                    <strong>{l.name}</strong>
                    <small>{l.tagline}</small>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="lab-workbench" key={`${activo}-${version}`}>
            <div className="lab-head">
              <div className="lab-title">
                <span className="lab-title-icon"><Icon size={22} /></span>
                <div>
                  <span className="tag tag--soft">{lab.tagline}</span>
                  <h2>{lab.name}</h2>
                  <p>{lab.description}</p>
                </div>
              </div>
              <button
                type="button"
                className="button button--ghost button--sm"
                onClick={() => setVersion((v) => v + 1)}
                title="Reiniciar simulación"
              >
                <Rotate size={16} />
                Reiniciar
              </button>
            </div>

            {Sim && <Sim />}

            <div className="lab-safety">
              <strong>Recuerda:</strong> los laboratorios virtuales no reemplazan las prácticas
              reales. Sirven para formular hipótesis y practicar antes del trabajo experimental.
            </div>
          </div>

          <div className="lab-bottom">
            <div className="lab-journal">
              <div className="journal-head">
                <h3>Bitácora de observaciones</h3>
                <span className="tag tag--soft">Se guarda solo en esta sesión</span>
              </div>
              <form onSubmit={guardar} className="journal-form">
                <label className="sr-only" htmlFor="observacion">Escribe tu observación</label>
                <textarea
                  id="observacion"
                  rows="3"
                  placeholder="Ej.: al subir el pH a 10 el indicador cambió a azul y la disolución se volvió básica…"
                  value={observacion}
                  onChange={(e) => setObservacion(e.target.value)}
                />
                <button type="submit" className="button button--primary button--sm">
                  Guardar observación
                </button>
              </form>
              {registros.length > 0 && (
                <ul className="journal-list">
                  {registros.map((r) => (
                    <li key={r.id}>
                      <span className="journal-time">{r.hora}</span>
                      <p>{r.texto}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <aside className="lab-side">
              <div className="side-card">
                <Lightbulb size={20} />
                <h3>Antes de experimentar</h3>
                <ul className="check-list check-list--compact">
                  <li><Check size={16} /> Formula una hipótesis</li>
                  <li><Check size={16} /> Cambia una variable a la vez</li>
                  <li><Check size={16} /> Registra lo que observas</li>
                </ul>
              </div>
              <div className="side-card side-card--accent">
                <Chat size={20} />
                <h3>Comparte tu conclusión</h3>
                <p>Publica tu hallazgo en el espacio de debate y compáralo con otros grupos.</p>
                <Link to="/debate" className="text-link">
                  Ir al debate
                  <ArrowRight size={16} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
