import { profile } from '../data'

export default function Home() {
  return (
    <section className="page home">
      <div className="container home__grid">
        <img className="home__photo" src={profile.photo} alt="Jéssica Souza" width="480" height="480" />

        <div className="home__text">
          <h1 className="home__hello">{profile.displayName}</h1>
          <p className="home__subtitle">{profile.mtb}</p>
          <p className="home__bio">{profile.bio}</p>
        </div>

        <nav className="circles" aria-label="Páginas">
          <a href="#/curriculo" className="circle circle--yellow">
            Currículo
          </a>
          <a href="#/projetos" className="circle circle--red">
            Projetos
          </a>
          <a href="#/contato" className="circle circle--teal">
            Contato
          </a>
        </nav>
      </div>
    </section>
  )
}
