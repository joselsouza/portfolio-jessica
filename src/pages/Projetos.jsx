import { useState } from 'react'
import { projects } from '../data'

export default function Projetos() {
  const [open, setOpen] = useState(null)

  return (
    <section className="page projetos">
      <div className="container">
        <div className="topics">
          {projects.map((p) => {
            const isOpen = open === p.id
            return (
              <div key={p.id} className="topic" data-open={isOpen ? '' : undefined}>
                <button
                  className="topic__btn"
                  aria-expanded={isOpen}
                  aria-controls={`lista-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                >
                  <span className="topic__head">
                    <span className="topic__name" style={{ color: p.color }}>
                      {p.name}
                    </span>
                    {p.subtitle && <span className="topic__sub">{p.subtitle}</span>}
                  </span>
                  <span className="topic__icon" aria-hidden="true" />
                </button>

                <div className="topic__panel" id={`lista-${p.id}`} inert={!isOpen}>
                  <div className="topic__inner">
                    {p.highlightNote && (
                      <p className="topic__note">
                        *As matérias em <span>vermelho</span> receberam destaque no Globo.com!
                      </p>
                    )}
                    <ul className={`stories ${p.items.length > 6 ? 'stories--cols' : ''}`}>
                      {p.items.map((it) => (
                        <li key={it.title}>
                          {it.url ? (
                            <a
                              href={it.url}
                              target="_blank"
                              rel="noreferrer"
                              className={`story ${it.highlight ? 'story--red' : ''}`}
                            >
                              {it.title}
                            </a>
                          ) : (
                            <span className="story story--nolink">{it.title}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
