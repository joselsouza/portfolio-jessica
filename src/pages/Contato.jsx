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
    <section className="contato">
      <div className="container contato__grid">
        <div className="contato__info" data-reveal>
          <h1 className="h-xl">Contato</h1>
          <p>Conheça mais sobre mim e meu trabalho!</p>

          <p className="contato__label">Telefone</p>
          <a href={profile.phoneHref} target="_blank" rel="noreferrer" title="Conversar no WhatsApp">
            {profile.phone}
          </a>

          <p className="contato__label">Email</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>

        <form className="form" onSubmit={onSubmit} data-reveal style={{ '--d': '90ms' }}>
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
          <div className="form__foot">
            <button type="submit" className="btn">
              Enviar
            </button>
            {sent && <p className="form__ok">Mensagem pronta no seu e-mail!</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
