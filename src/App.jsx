import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Curriculo from './pages/Curriculo'
import Projetos from './pages/Projetos'
import Contato from './pages/Contato'

// Rotas por hash (#/curriculo, #/projetos...) para funcionar em qualquer hospedagem estática.
const pages = {
  '/': { el: Home, title: 'Jornalista | Jornalismo' },
  '/curriculo': { el: Curriculo, title: 'Currículo | Portfólio' },
  '/projetos': { el: Projetos, title: 'Projetos | Portfólio' },
  '/contato': { el: Contato, title: 'Contato | Portfólio' },
}

const getRoute = () => {
  const r = window.location.hash.replace(/^#/, '') || '/'
  return pages[r] ? r : '/'
}

export default function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = `${pages[route].title} | Jéssica Souza`
  }, [route])

  const Page = pages[route].el
  return (
    <div className="site">
      <Header route={route} />
      <main key={route} className="fade">
        <Page />
      </main>
      <Footer />
    </div>
  )
}
