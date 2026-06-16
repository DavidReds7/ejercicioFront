import { Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/producto/:id" element={<ProductDetail />} />
    </Routes>
  )
}

export default App
