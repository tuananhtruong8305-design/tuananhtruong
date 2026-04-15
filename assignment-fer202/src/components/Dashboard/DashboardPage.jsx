import { useMemo, useState } from 'react'
import { Badge, Button, Col, Container, Form, Modal, Row, Table } from 'react-bootstrap'
import { useProducts } from '../../hooks/useProducts'

const emptyForm = {
  name: '',
  category: '',
  gender: '',
  sizeOptions: '',
  color: '',
  price: '',
  rating: '',
  isNew: false,
  isSale: false,
  image: '',
  stock: '',
}

function DashboardPage() {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } = useProducts()
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formState, setFormState] = useState(emptyForm)

  const modalTitle = useMemo(
    () => (editingId ? 'Edit Product' : 'Add Product'),
    [editingId],
  )

  const openAddModal = () => {
    setEditingId(null)
    setFormState(emptyForm)
    setShowModal(true)
  }

  const openEditModal = (product) => {
    setEditingId(product.id)
    setFormState({
      ...product,
      sizeOptions: product.sizeOptions.join(', '),
    })
    setShowModal(true)
  }

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const payload = {
      ...formState,
      sizeOptions: formState.sizeOptions,
    }

    if (editingId) {
      updateProduct(editingId, payload)
    } else {
      addProduct(payload)
    }

    setShowModal(false)
    setFormState(emptyForm)
    setEditingId(null)
  }

  return (
    <Container className="py-4 py-lg-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="mb-0">Dashboard - Product Management</h2>
        <div className="d-flex gap-2">
          <Button variant="dark" onClick={openAddModal}>
            Add Product
          </Button>
          <Button variant="outline-danger" onClick={resetProducts}>
            Reset Default Data
          </Button>
        </div>
      </div>

      <div className="panel-box p-3 p-lg-4">
        <Table responsive hover className="align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Stock</th>
              <th>Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price}</td>
                <td>{product.rating}</td>
                <td>{product.stock}</td>
                <td>
                  <div className="d-flex gap-1">
                    {product.isNew && <Badge bg="success">NEW</Badge>}
                    {product.isSale && (
                      <Badge bg="warning" text="dark">
                        SALE
                      </Badge>
                    )}
                  </div>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Button size="sm" variant="outline-secondary" onClick={() => openEditModal(product)}>
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{modalTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="name">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="category">
                  <Form.Label>Category</Form.Label>
                  <Form.Control
                    name="category"
                    value={formState.category}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="gender">
                  <Form.Label>Gender</Form.Label>
                  <Form.Control
                    name="gender"
                    value={formState.gender}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="color">
                  <Form.Label>Color</Form.Label>
                  <Form.Control
                    name="color"
                    value={formState.color}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="sizeOptions">
                  <Form.Label>Sizes (comma separated)</Form.Label>
                  <Form.Control
                    name="sizeOptions"
                    value={formState.sizeOptions}
                    onChange={handleInputChange}
                    placeholder="S, M, L"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="image">
                  <Form.Label>Image URL</Form.Label>
                  <Form.Control
                    name="image"
                    value={formState.image}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="price">
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={formState.price}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="rating">
                  <Form.Label>Rating</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.1"
                    max="5"
                    min="0"
                    name="rating"
                    value={formState.rating}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="stock">
                  <Form.Label>Stock</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={formState.stock}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex gap-4 mt-3">
              <Form.Check
                type="checkbox"
                id="isNew"
                label="Is New"
                name="isNew"
                checked={formState.isNew}
                onChange={handleInputChange}
              />
              <Form.Check
                type="checkbox"
                id="isSale"
                label="Is Sale"
                name="isSale"
                checked={formState.isSale}
                onChange={handleInputChange}
              />
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="dark">
                Save
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  )
}

export default DashboardPage
