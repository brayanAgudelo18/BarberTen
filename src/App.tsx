import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Servicios from './pages/Servicios'
import Tienda from './pages/Tienda'
import Citas from './pages/Citas'
import Rifas from './pages/Rifas'
import Promociones from './pages/Promociones'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/tienda" element={<Tienda />} />
        <Route path="/citas" element={<Citas />} />
        <Route path="/rifas" element={<Rifas />} />
        <Route path="/promociones" element={<Promociones />} />
      </Routes>
    </Layout>
  )
}

export default App
