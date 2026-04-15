import { Col, Container, Row } from 'react-bootstrap'

function AboutPage() {
  return (
    <Container className="py-4 py-lg-5">
      <Row className="g-4 align-items-center">
        <Col lg={7}>
          <div className="panel-box p-4 p-lg-5">
            <h2 className="mb-3">About Fashion Shop</h2>
            <p className="mb-3">
              Fashion Shop is a modern local boutique concept focused on quality wardrobe staples,
              seasonal trends, and versatile styling for everyday life.
            </p>
            <p className="mb-3">
              Our mission is to make style simple and enjoyable: curated outfits, transparent pricing,
              and pieces that work from office to weekend.
            </p>
            <p className="mb-0">
              This demo project is built with React + Vite, showcasing router navigation, context state
              management, and form validation without any external API.
            </p>
          </div>
        </Col>
        <Col lg={5}>
          <div className="about-banner p-4 p-lg-5">
            <h3>Why Customers Love Us</h3>
            <ul className="mb-0">
              <li>Curated quality products</li>
              <li>Fast and easy checkout</li>
              <li>Simple admin management</li>
              <li>Responsive shopping experience</li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default AboutPage
