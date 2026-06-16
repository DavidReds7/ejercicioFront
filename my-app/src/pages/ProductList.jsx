import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [orden, setOrden] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudieron cargar los productos')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  function ordenar(lista) {
    const copia = [...lista]

    if (orden === 'precio-asc') {
      copia.sort((a, b) => a.price - b.price)
    } else if (orden === 'precio-desc') {
      copia.sort((a, b) => b.price - a.price)
    } else if (orden === 'rating-asc') {
      copia.sort((a, b) => a.rating.rate - b.rating.rate)
    } else if (orden === 'rating-desc') {
      copia.sort((a, b) => b.rating.rate - a.rating.rate)
    }

    return copia
  }

  const productosOrdenados = ordenar(products)

  if (loading) {
    return <p className="text-center mt-5">Cargando productos...</p>
  }

  if (error) {
    return <p className="text-center mt-5 text-danger">{error}</p>
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Tienda</h1>

      <div className="mb-4">
        <label className="me-2">Ordenar por:</label>
        <select
          className="form-select d-inline-block w-auto"
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
        >
          <option value="">Sin orden</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="rating-asc">Rating: menor a mayor</option>
          <option value="rating-desc">Rating: mayor a mayor</option>
        </select>
      </div>

      <div className="row">
        {productosOrdenados.map((product) => (
          <div className="col-12 col-sm-6 col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.image}
                className="card-img-top p-3"
                alt={product.title}
                style={{ height: 200, objectFit: 'contain' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{ fontSize: '1rem' }}>
                  {product.title}
                </h5>
                <p className="card-text text-muted mb-1">{product.category}</p>
                <p className="card-text fw-bold mb-1">${product.price.toFixed(2)}</p>
                <p className="card-text mb-3">
                  ⭐ {product.rating.rate} ({product.rating.count} reviews)
                </p>
                <Link to={`/producto/${product.id}`} className="btn btn-primary mt-auto">
                  Ver detalle
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList
