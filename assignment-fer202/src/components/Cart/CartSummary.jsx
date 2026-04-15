import { Button, Table } from 'react-bootstrap'
import { useCart } from '../../hooks/useCart'

function CartSummary() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart()

  if (cartItems.length === 0) {
    return <p className="text-muted">Your cart is empty. Add products from Home page.</p>
  }

  return (
    <div className="cart-table-wrap">
      <Table responsive hover className="align-middle">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <Button size="sm" variant="outline-secondary" onClick={() => decreaseQuantity(item.id)}>
                    -
                  </Button>
                  <span>{item.quantity}</span>
                  <Button size="sm" variant="outline-secondary" onClick={() => increaseQuantity(item.id)}>
                    +
                  </Button>
                </div>
              </td>
              <td>${item.price * item.quantity}</td>
              <td>
                <Button size="sm" variant="outline-danger" onClick={() => removeFromCart(item.id)}>
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between flex-wrap gap-2">
        <strong>Total items: {totalItems}</strong>
        <strong className="text-danger">Grand total: ${totalPrice.toFixed(2)}</strong>
      </div>
    </div>
  )
}

export default CartSummary
