import { education, experiences } from '../data'

export default function Curriculo() {
  const half = Math.ceil(education.length / 2)
  const eduCols = [education.slice(0, half), education.slice(half)]

  return (
    <section className="page curriculo">
      <div className="container">
        <h2 className="title-md">Experiência profissional</h2>

        <div className="exp-grid">
          {experiences.map((exp) => (
            <article key={exp.title} className="exp">
              <h3 className="title-sm">{exp.title}</h3>
              <p className="exp__dates">
                {exp.periods.map((p, i) => (
                  <span key={p}>
                    {i > 0 && ' | '}
                    <span className="nowrap">{p}</span>
                  </span>
                ))}
              </p>
              <ul className="exp__list text">
                {exp.bullets.map((b) => (
                  <li key={b}>- {b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h2 className="title-md edu-title">Educação</h2>

        <div className="edu-grid">
          {eduCols.map((col, i) => (
            <div key={i} className="edu-col">
              {col.map((e) => (
                <article key={e.school} className="edu">
                  <h3 className="title-sm">{e.school}</h3>
                  <p className="text">{e.course}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <hr className="divider" />
    </section>
  )
}
