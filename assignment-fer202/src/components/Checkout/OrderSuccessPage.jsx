import { Button, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function OrderSuccessPage() {
  return (
    <Container className="py-5 text-center">
      <div className="panel-box p-4 p-lg-5 mx-auto" style={{ maxWidth: '680px' }}>
        <h2 className="mb-3">Order Confirmed</h2>
        <p className="text-muted mb-4">
          Thank you for shopping with Fashion Shop. Your order has been received successfully.
        </p>
        <Button as={Link} to="/" variant="dark">
          Continue Shopping
        </Button>
      </div>
    </Container>
  )
}

export default OrderSuccessPage
