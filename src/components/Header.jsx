import { profile } from '../data'

const links = [
  { to: '/curriculo', label: 'Currículo' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/contato', label: 'Contato' },
]

export default function Header({ route }) {
  return (
    <header className="header">
      <a href="#/" className="logo" aria-label="Início">
        <span className="logo__dot" aria-hidden="true" />
        <span className="logo__text">
          <span className="logo__name">{profile.name}</span>
          <span className="logo__role">{profile.role}</span>
        </span>
      </a>

      <nav className="menu" aria-label="Menu do site">
        <ul>
          {links.map((l) => (
            <li key={l.to}>
              <a href={`#${l.to}`} className={route === l.to ? 'is-active' : ''}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
