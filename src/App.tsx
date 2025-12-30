import { Route, Routes } from 'react-router-dom'
import Orders from './components/pages/Orders'
import Scan from './components/pages/Scan'
import Menu, { MenuItem } from './components/ui/Menu/Menu'
import ScanPovernenna from './components/pages/ScanPorvernenna'

function App() {

  return (
    <>
      <div>
        <Menu>
          <MenuItem to="/" label="Сканування" />
          <MenuItem to="/povernenna" label="Сканування на повернення" />
          <MenuItem to="/scanned" label="Відскановані" />
        </Menu>

        <Routes>
          <Route path="/" element={<Scan />} />
          <Route path="/povernenna" element={<ScanPovernenna />} />
          <Route path="/scanned" element={<Orders />} />
        </Routes>
      </div>
    </>
  )
}

export default App
