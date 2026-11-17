import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Curriculo from './pages/Curriculo'
import Materias from './pages/Materias'
import Contato from './pages/Contato'
import { useReveal } from './useReveal'

// Rotas por hash (#/materias, #/curriculo...) para funcionar em qualquer hospedagem estática.
// #/materias/<veículo> abre a página já filtrada (ex.: #/materias/extra).
const pages = {
  '/': { el: Home, title: 'Jornalista' },
  '/materias': { el: Materias, title: 'Matérias' },
  '/curriculo': { el: Curriculo, title: 'Currículo' },
  '/contato': { el: Contato, title: 'Contato' },
}
const aliases = { '/projetos': '/materias' }

const getRoute = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [, first = '', param = ''] = raw.split('/')
  let path = '/' + first
  path = aliases[path] || path
  return pages[path] ? { path, param } : { path: '/', param: '' }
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
    document.title = `${pages[route.path].title} | Jéssica Souza`
  }, [route.path])

  useReveal(route.path)

  const Page = pages[route.path].el
  return (
    <div className="site">
      <Header route={route.path} />
      <main key={route.path + route.param}>
        <Page param={route.param} />
      </main>
      <Footer />
    </div>
  )
}
