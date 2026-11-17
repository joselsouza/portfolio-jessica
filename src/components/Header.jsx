import { profile } from '../data'
import { LinkedinIcon } from './Icons'

const links = [
  { to: '/materias', label: 'Matérias' },
  { to: '/curriculo', label: 'Currículo' },
  { to: '/contato', label: 'Contato' },
]

export default function Header({ route }) {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#/" className="brand">
          {profile.displayName}
        </a>

        <nav className="menu" aria-label="Menu do site">
          {links.map((l) => (
            <a key={l.to} href={`#${l.to}`} className={route === l.to ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="in-badge" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
        </nav>
      </div>
    </header>
  )
}
