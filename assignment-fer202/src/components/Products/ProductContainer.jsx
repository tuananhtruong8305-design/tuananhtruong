import { useState } from 'react'
import { Alert, Container } from 'react-bootstrap'
import { useCart } from '../../hooks/useCart'
import { useProducts } from '../../hooks/useProducts'
import ProductDetailModal from './ProductDetailModal'
import ProductList from './ProductList'

function ProductContainer() {
  const { products } = useProducts()
  const { addToCart } = useCart()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [notice, setNotice] = useState('')

  const handleViewDetail = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    setNotice(`${product.name} added to cart`)
    setTimeout(() => setNotice(''), 1800)
  }

  return (
    <Container className="py-4 py-lg-5">
      <header className="mb-4">
        <h1 className="display-6 fw-bold mb-2">Seasonal Fashion Picks</h1>
        <p className="text-muted mb-0">Trendy outfits curated for your daily style.</p>
      </header>

      {notice && (
        <Alert variant="success" className="border-0 shadow-sm">
          {notice}
        </Alert>
      )}

      <ProductList
        products={products}
        onViewDetail={handleViewDetail}
        onAddToCart={handleAddToCart}
      />

      <ProductDetailModal
        product={selectedProduct}
        show={showModal}
        onClose={() => setShowModal(false)}
        onAddToCart={handleAddToCart}
      />
    </Container>
  )
}

export default ProductContainer
