import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'
import { useTheme } from '../../hooks/useTheme'

function AppNavbar() {
  const { totalItems } = useCart()
  const { theme, toggleTheme } = useTheme()
  const { currentUser, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Navbar expand="lg" className="fashion-navbar sticky-top py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          Fashion Shop
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="fashion-navbar" />
        <Navbar.Collapse id="fashion-navbar">
          <Nav className="me-auto gap-lg-2">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>
            <Nav.Link as={NavLink} to="/checkout">
              Checkout
              <Badge bg="warning" text="dark" className="ms-2">
                {totalItems}
              </Badge>
            </Nav.Link>
            {isAuthenticated && (
              <Nav.Link as={NavLink} to="/dashboard">
                Dashboard
              </Nav.Link>
            )}
          </Nav>

          <div className="d-flex flex-wrap align-items-center gap-2 mt-3 mt-lg-0">
            <Button variant="outline-secondary" size="sm" onClick={toggleTheme}>
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </Button>

            {isAuthenticated ? (
              <>
                <span className="user-chip">{currentUser.fullName}</span>
                <Button variant="danger" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Button as={Link} to="/login" variant="dark" size="sm">
                Login
              </Button>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
