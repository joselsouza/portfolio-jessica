import { education, experiences } from '../data'

const d = (ms) => ({ '--d': `${ms}ms` })

export default function Curriculo() {
  return (
    <>
      <section className="cv">
        <div className="container">
          <h1 className="h-xl" data-reveal>
            Experiência profissional
          </h1>

          <div className="cv__list">
            {experiences.map((exp, i) => {
              const [role, company] = exp.title.split(' - ')
              return (
                <article key={exp.title} className="exp" data-reveal style={d(i * 70)}>
                  <div className="exp__head">
                    <h2 className="h-md">{role}</h2>
                    <p className="exp__company">{company}</p>
                    <p className="exp__dates">
                      {exp.periods.map((p, j) => (
                        <span key={p}>
                          {j > 0 && ' | '}
                          <span className="nowrap">{p}</span>
                        </span>
                      ))}
                    </p>
                  </div>
                  <ul className="exp__list">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="faixa faixa--edu">
        <div className="container">
          <h2 className="h-xl" data-reveal>
            Educação
          </h2>
          <div className="edu-grid">
            {education.map((e, j) => (
              <article key={e.school} className="edu" data-reveal style={d(j * 60)}>
                <h3 className="h-sm">{e.school}</h3>
                <p>{e.course}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
