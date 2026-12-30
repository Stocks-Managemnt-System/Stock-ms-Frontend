import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Categories from './pages/Categories'
import Reports from './pages/Reports'
import StockIn from './pages/StockIn'
import StockOut from './pages/StockOut'
import Suppliers from './pages/Suppliers'
import Users from './pages/Users'

const App = ()=>{
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route element={<MainLayout/>}>
      <Route path='/' element={<Dashboard />}/>
      <Route path='/products' element={<Products />} />
      <Route path='/categories' element={<Categories />} />
      <Route path='/reports' element={<Reports />} />
      <Route path='/stockIn' element={<StockIn />} />
      <Route path='/stockOut' element={<StockOut />} />
      <Route path='/suppliers' element={<Suppliers />} />
      <Route path='/users' element={<Users />} />


      </Route>
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App