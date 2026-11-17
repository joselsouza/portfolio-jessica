import { profile } from '../data'
import { outlets } from '../materias'
import { LinkedinIcon } from '../components/Icons'

// --d: atraso de entrada (ms), irregular de propósito para a sequência não ficar mecânica
const d = (ms) => ({ '--d': `${ms}ms` })

export default function Home() {
  return (
    <>
      <section className="sobre">
        <div className="container sobre__grid">
          <img
            className="sobre__photo"
            src={profile.photo}
            alt="Jéssica Souza"
            width="800"
            height="800"
            data-reveal
            style={d(0)}
          />

          <div className="sobre__text">
            <h1 className="h-xl" data-reveal style={d(70)}>
              {profile.displayName}
            </h1>
            <p className="sobre__mtb" data-reveal style={d(130)}>
              {profile.mtb}
            </p>
            <p className="sobre__bio" data-reveal style={d(190)}>
              {profile.bio}
            </p>
            <div className="sobre__actions" data-reveal style={d(260)}>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="in-badge" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href="#/materias" className="text-link">
                Ver matérias
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="faixa">
        <div className="container" data-reveal>
          <p className="faixa__label">Passagens por</p>
          <p className="faixa__outlets">
            {outlets.map((o, i) => (
              <span key={o.id}>
                {i > 0 && <span className="faixa__sep"> · </span>}
                <a href={`#/materias/${o.id}`}>{o.name}</a>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  )
}
