import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/home/Home.jsx'
import { Candidatos }  from './pages/Candidatos/Candidatos.jsx'
import { Votacion } from './pages/Votacion/Votacion.jsx'
import { Nav } from './components/Nav/Nav.jsx'
import { Footer } from './components/Footer/Footer.jsx';

export const App = () => {
  return (
    <>
    <Nav />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/candidatos" element={<Candidatos />} />
      <Route path="/votacion" element={<Votacion />} />
    </Routes>
    <Footer />
    </>
  )
}
