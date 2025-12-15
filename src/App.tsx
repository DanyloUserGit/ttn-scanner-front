import { Route, Routes } from 'react-router-dom'
import Orders from './components/pages/Orders'
import Scan from './components/pages/Scan'
// import Menu, { MenuItem } from './components/ui/Menu/Menu'

function App() {

  return (
    <>
      <div>
        {/* <Menu>
          <MenuItem to="/" label="Сканування" />
          <MenuItem to="/scanned" label="Відскановані" />
        </Menu> */}

        <Routes>
          <Route path="/" element={<Scan />} />
          <Route path="/scanned" element={<Orders />} />
        </Routes>
      </div>
    </>
  )
}

export default App
