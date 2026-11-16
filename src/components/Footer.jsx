import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__col">
        <p className="title-sm">Telefone</p>
        <a href={profile.phoneHref} className="text">
          {profile.phone}
        </a>
      </div>
      <div className="footer__col">
        <p className="title-sm">Email</p>
        <a href={`mailto:${profile.email}`} className="text">
          {profile.email}
        </a>
      </div>
      <div className="footer__col footer__col--social">
        <p className="title-sm">Me siga no Linkedin!</p>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer__in">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
            />
          </svg>
        </a>
      </div>
    </footer>
  )
}
