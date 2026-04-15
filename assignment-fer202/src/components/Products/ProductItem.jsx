import { Badge, Button, Card } from 'react-bootstrap'

function ProductItem({ product, onViewDetail, onAddToCart }) {
  return (
    <Card className="h-100 shadow-sm border-0 product-card">
      <Card.Img variant="top" src={product.image} alt={product.name} className="product-image" />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2 d-flex gap-2">
          {product.isNew && <Badge bg="success">NEW</Badge>}
          {product.isSale && <Badge bg="warning" text="dark">SALE</Badge>}
        </div>

        <Card.Title className="fs-5 mb-2">{product.name}</Card.Title>
        <Card.Text className="text-muted mb-1">{product.category}</Card.Text>
        <Card.Text className="mb-1">Size: {product.sizeOptions.join(', ')}</Card.Text>
        <Card.Text className="mb-1">Color: {product.color}</Card.Text>
        <Card.Text className="mb-1">Rating: {product.rating} / 5</Card.Text>
        <Card.Text className="fw-bold fs-5 text-danger mb-3">${product.price}</Card.Text>

        <div className="mt-auto d-flex gap-2">
          <Button variant="outline-dark" onClick={() => onViewDetail(product)}>
            View Detail
          </Button>
          <Button variant="dark" onClick={() => onAddToCart(product)}>
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ProductItem
