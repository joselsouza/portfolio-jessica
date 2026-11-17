import { profile } from '../data'
import { LinkedinIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__label">Telefone</p>
          <a href={profile.phoneHref} target="_blank" rel="noreferrer" title="Conversar no WhatsApp">
            {profile.phone}
          </a>
        </div>
        <div>
          <p className="footer__label">Email</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div>
          <p className="footer__label">Me siga no Linkedin!</p>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="in-badge" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
