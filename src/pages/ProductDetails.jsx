
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading product...</p>
  if (!product) return <p>Product not found.</p>

  return (
    <div className="products-section">
      <div className="product-card">
        <img src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3 className="price">${product.price}</h3>
        <p>Category: {product.category}</p>
        <p>Rating: {product.rating?.rate} / 5</p>
      </div>
    </div>
  )
}

export default ProductDetails
