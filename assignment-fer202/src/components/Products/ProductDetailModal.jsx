import { Badge, Button, Col, Modal, Row } from 'react-bootstrap'

function ProductDetailModal({ product, show, onClose, onAddToCart }) {
  if (!product) {
    return null
  }

  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{product.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="g-4">
          <Col md={6}>
            <img src={product.image} alt={product.name} className="img-fluid rounded-3" />
          </Col>
          <Col md={6}>
            <p className="mb-2">
              <strong>Category:</strong> {product.category}
            </p>
            <p className="mb-2">
              <strong>Gender:</strong> {product.gender}
            </p>
            <p className="mb-2">
              <strong>Color:</strong> {product.color}
            </p>
            <p className="mb-2">
              <strong>Sizes:</strong> {product.sizeOptions.join(', ')}
            </p>
            <p className="mb-2">
              <strong>Rating:</strong> {product.rating} / 5
            </p>
            <p className="mb-2">
              <strong>Stock:</strong> {product.stock}
            </p>
            <h4 className="text-danger mt-3">${product.price}</h4>
            <div className="d-flex gap-2 mb-3">
              {product.isNew && <Badge bg="success">NEW</Badge>}
              {product.isSale && <Badge bg="warning" text="dark">SALE</Badge>}
            </div>
            <Button variant="dark" onClick={() => onAddToCart(product)}>
              Add to Cart
            </Button>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  )
}

export default ProductDetailModal
