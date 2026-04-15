import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import CartSummary from '../Cart/CartSummary'
import { useCart } from '../../hooks/useCart'

const checkoutSchema = Yup.object({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^\d{10}$/, 'Phone must be exactly 10 digits')
    .required('Phone is required'),
  address: Yup.string().required('Address is required'),
  paymentMethod: Yup.string().required('Please choose a payment method'),
  agreeTerms: Yup.boolean().oneOf([true], 'You must agree with terms'),
})

function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, clearCart, totalPrice } = useCart()

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: '',
      agreeTerms: false,
    },
    validationSchema: checkoutSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        totalPrice,
        items: cartItems,
        orderedAt: new Date().toISOString(),
      }

      localStorage.setItem('fashion-shop-last-order', JSON.stringify(payload))
      clearCart()
      navigate('/order-success')
    },
  })

  return (
    <Container className="py-4 py-lg-5">
      <h2 className="mb-4">Checkout</h2>

      <Row className="g-4">
        <Col lg={7}>
          <div className="panel-box p-3 p-lg-4">
            <h4 className="mb-3">Shipping & Payment</h4>
            <Form noValidate onSubmit={formik.handleSubmit}>
              <Form.Group className="mb-3" controlId="fullName">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  name="fullName"
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.fullName && Boolean(formik.errors.fullName)}
                />
                <Form.Control.Feedback type="invalid">{formik.errors.fullName}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.email && Boolean(formik.errors.email)}
                />
                <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="phone">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.phone && Boolean(formik.errors.phone)}
                />
                <Form.Control.Feedback type="invalid">{formik.errors.phone}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="address">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  name="address"
                  as="textarea"
                  rows={3}
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.address && Boolean(formik.errors.address)}
                />
                <Form.Control.Feedback type="invalid">{formik.errors.address}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="paymentMethod">
                <Form.Label>Payment Method</Form.Label>
                <Form.Select
                  name="paymentMethod"
                  value={formik.values.paymentMethod}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    formik.touched.paymentMethod && Boolean(formik.errors.paymentMethod)
                  }
                >
                  <option value="">Select method</option>
                  <option value="cod">Cash on Delivery</option>
                  <option value="card">Credit Card</option>
                  <option value="bank">Bank Transfer</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {formik.errors.paymentMethod}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4" controlId="agreeTerms">
                <Form.Check
                  name="agreeTerms"
                  type="checkbox"
                  label="I agree with shop terms and return policy"
                  checked={formik.values.agreeTerms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.agreeTerms && Boolean(formik.errors.agreeTerms)}
                  feedback={formik.errors.agreeTerms}
                  feedbackType="invalid"
                />
              </Form.Group>

              <Button type="submit" variant="dark" disabled={cartItems.length === 0}>
                Place Order
              </Button>
            </Form>
          </div>
        </Col>

        <Col lg={5}>
          <div className="panel-box p-3 p-lg-4">
            <h4 className="mb-3">Your Cart</h4>
            <CartSummary />
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default CheckoutPage
