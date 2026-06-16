import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('No se encontró el producto')
        return res.json()
      })
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <p className="text-center mt-5">Cargando producto...</p>
  }

  if (error) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <Link to="/" className="btn btn-secondary">Volver al listado</Link>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-link mb-3 ps-0">
        ← Volver
      </Link>

      <div className="row">
        <div className="col-md-5 mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid border p-3 bg-white"
            style={{ maxHeight: 400, objectFit: 'contain', width: '100%' }}
          />
        </div>

        <div className="col-md-7">
          <h1 style={{ fontSize: '1.5rem' }}>{product.title}</h1>
          <p className="text-muted">{product.category}</p>
          <h2 className="text-primary">${product.price.toFixed(2)}</h2>
          <p>
            ⭐ {product.rating.rate} — {product.rating.count} opiniones
          </p>
          <hr />
          <h5>Descripción</h5>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
