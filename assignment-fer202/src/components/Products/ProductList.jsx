import { Col, Row } from 'react-bootstrap'
import ProductItem from './ProductItem'

function ProductList({ products, onViewDetail, onAddToCart }) {
  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product.id} xl={3} lg={4} md={6}>
          <ProductItem
            product={product}
            onViewDetail={onViewDetail}
            onAddToCart={onAddToCart}
          />
        </Col>
      ))}
    </Row>
  )
}

export default ProductList
