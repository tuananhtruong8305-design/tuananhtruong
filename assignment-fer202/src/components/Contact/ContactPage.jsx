import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useState } from 'react'

const contactSchema = Yup.object({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^\d{10}$/, 'Phone must be exactly 10 digits')
    .required('Phone is required'),
  message: Yup.string().min(10, 'Please enter at least 10 characters').required('Message is required'),
})

function ContactPage() {
  const [submitted, setSubmitted] = useState(null)

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      message: '',
    },
    validationSchema: contactSchema,
    onSubmit: (values, helpers) => {
      setSubmitted(values)
      helpers.resetForm()
    },
  })

  return (
    <Container className="py-4 py-lg-5">
      <div className="panel-box p-4 p-lg-5 mx-auto" style={{ maxWidth: '720px' }}>
        <h2 className="mb-3">Contact Us</h2>
        <p className="text-muted mb-4">
          Have questions about sizing, products, or orders? Send us your message.
        </p>

        {submitted && (
          <Alert variant="success">
            <Alert.Heading>Submitted JSON</Alert.Heading>
            <pre className="mb-0">{JSON.stringify(submitted, null, 2)}</pre>
          </Alert>
        )}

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

          <Form.Group className="mb-4" controlId="message">
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="message"
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isInvalid={formik.touched.message && Boolean(formik.errors.message)}
            />
            <Form.Control.Feedback type="invalid">{formik.errors.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" variant="dark">
            Send Message
          </Button>
        </Form>
      </div>
    </Container>
  )
}

export default ContactPage
