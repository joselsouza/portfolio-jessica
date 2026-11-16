import { useState } from 'react'
import { profile } from '../data'

// Sem servidor: o formulário monta um e-mail e abre o aplicativo de e-mail do visitante.
export default function Contato() {
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nome = `${f.get('nome') || ''} ${f.get('sobrenome') || ''}`.trim()
    const subject = f.get('assunto') || 'Contato pelo site'
    const body = `${f.get('mensagem') || ''}\n\n${nome}\n${f.get('email') || ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="page contato">
      <div className="container contato__grid">
        <div className="contato__info">
          <h1 className="title-lg">Contato</h1>
          <p className="text">Conheça mais sobre mim e meu trabalho!</p>

          <p className="title-sm contato__label">Telefone</p>
          <a href={profile.phoneHref} className="text">
            {profile.phone}
          </a>

          <p className="title-sm contato__label">Email</p>
          <a href={`mailto:${profile.email}`} className="text">
            {profile.email}
          </a>
          <a href={`mailto:${profile.emailAlt}`} className="text">
            {profile.emailAlt}
          </a>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <label className="field">
            <span>Nome</span>
            <input name="nome" type="text" autoComplete="given-name" />
          </label>
          <label className="field">
            <span>Sobrenome</span>
            <input name="sobrenome" type="text" autoComplete="family-name" />
          </label>
          <label className="field">
            <span>Email *</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="field">
            <span>Assunto</span>
            <input name="assunto" type="text" />
          </label>
          <label className="field field--msg">
            <span>Mensagem</span>
            <textarea name="mensagem" />
          </label>
          <button type="submit" className="circle circle--yellow form__send">
            Enviar
          </button>
          {sent && <p className="form__ok">Mensagem pronta no seu e-mail!</p>}
        </form>
      </div>
    </section>
  )
}
