import { useMemo, useState } from 'react'
import { materias, outlets } from '../materias'
import { ArrowIcon, PlayIcon } from '../components/Icons'

const PAGE = 8

const sorts = [
  { id: 'destaques', label: 'Destaques' },
  { id: 'recentes', label: 'Mais recentes' },
  { id: 'antigas', label: 'Mais antigas' },
  { id: 'alfabetica', label: 'Alfabética' },
]

const byDate = (dir) => (a, b) => {
  if (!a.date || !b.date) return a.date ? -1 : b.date ? 1 : 0 // sem data vai para o fim
  return dir * a.date.localeCompare(b.date)
}
const sorters = {
  // destaques do Globo.com primeiro; depois, as mais recentes
  destaques: (a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0) || byDate(-1)(a, b),
  recentes: byDate(-1),
  antigas: byDate(1),
  alfabetica: (a, b) => a.title.localeCompare(b.title, 'pt-BR', { ignorePunctuation: true }),
}

const fmtDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

const outletName = Object.fromEntries(outlets.map((o) => [o.id, o.name]))
const countOf = (id) => materias.filter((m) => m.outlet === id).length

export default function Materias({ param }) {
  const [outlet, setOutlet] = useState(outletName[param] ? param : 'todas')
  const [sort, setSort] = useState('recentes')
  const [visible, setVisible] = useState(PAGE)

  const list = useMemo(
    () => materias.filter((m) => outlet === 'todas' || m.outlet === outlet).sort(sorters[sort]),
    [outlet, sort],
  )
  const shown = list.slice(0, visible)

  function pick(id) {
    setOutlet(id)
    setVisible(PAGE)
    // atualiza o endereço (link compartilhável) sem recarregar a página
    window.history.replaceState(null, '', id === 'todas' ? '#/materias' : `#/materias/${id}`)
  }

  const filters = [{ id: 'todas', name: 'Todas', n: materias.length }, ...outlets.map((o) => ({ ...o, n: countOf(o.id) }))]

  return (
    <>
      <section className="banda">
        <div className="container">
          <h1 className="h-xl">Matérias</h1>
          <p>Cobertura de pautas factuais, econômicas e internacionais, além da produção de vídeos e roteiros para programas de televisão.</p>
        </div>
      </section>

      <section className="materias">
        <div className="container">
          <div className="controles">
            <div className="chips" role="group" aria-label="Filtrar por veículo">
              {filters.map((f) => (
                <button key={f.id} className="chip" aria-pressed={outlet === f.id} onClick={() => pick(f.id)}>
                  {f.name} <span className="chip__n">{f.n}</span>
                </button>
              ))}
            </div>

            <label className="ordenar">
              <span>Ordenar por</span>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value)
                  setVisible(PAGE)
                }}
              >
                {sorts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* a chave refaz a lista (e a animação de entrada) quando o filtro ou a ordem mudam */}
          <div className="lista" key={outlet + sort}>
            {shown.map((m, i) => (
              <article key={m.url + m.title} className="mat" style={{ '--i': i % PAGE }}>
                <a href={m.url} target="_blank" rel="noreferrer" className="mat__link">
                  <div className={`mat__img ${m.image ? '' : 'mat__img--vazia'}`}>
                    {m.image ? (
                      <img src={m.image} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <span>{outletName[m.outlet]}</span>
                    )}
                    {m.highlight && <span className="mat__flag">Destaque no Globo.com</span>}
                    {m.video && (
                      <span className="mat__play">
                        <PlayIcon />
                      </span>
                    )}
                  </div>
                  <div className="mat__body">
                    <p className="mat__meta">
                      <strong>{outletName[m.outlet]}</strong> • {m.section}
                      {m.date && <> • {fmtDate(m.date)}</>}
                    </p>
                    <h2 className="mat__title">{m.title}</h2>
                    {m.desc && <p className="mat__desc">{m.desc}</p>}
                    <span className="mat__cta">
                      {m.video ? 'Assistir' : m.outlet === 'band' ? 'Abrir página' : 'Ler matéria'} <ArrowIcon />
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>

          <div className="mais">
            <p aria-live="polite">
              Mostrando {shown.length} de {list.length} {list.length === 1 ? 'matéria' : 'matérias'}
            </p>
            {visible < list.length && (
              <button className="btn" onClick={() => setVisible((v) => v + PAGE)}>
                Ver mais matérias
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
