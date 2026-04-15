import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useAuth } from '../../hooks/useAuth'

const loginSchema = Yup.object({
  username: Yup.string().required('Username is required'),
  password: Yup.string().required('Password is required'),
})

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [authError, setAuthError] = useState('')

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      const result = login(values.username, values.password)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setAuthError(result.message)
      }
    },
  })

  return (
    <Container className="py-5">
      <div className="panel-box p-4 p-lg-5 mx-auto" style={{ maxWidth: '500px' }}>
        <h2 className="mb-2">Admin Login</h2>
        <p className="text-muted mb-4">Use account: admin / admin123</p>

        {authError && <Alert variant="danger">{authError}</Alert>}

        <Form noValidate onSubmit={formik.handleSubmit}>
          <Form.Group className="mb-3" controlId="username">
            <Form.Label>Username</Form.Label>
            <Form.Control
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isInvalid={formik.touched.username && Boolean(formik.errors.username)}
            />
            <Form.Control.Feedback type="invalid">{formik.errors.username}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              isInvalid={formik.touched.password && Boolean(formik.errors.password)}
            />
            <Form.Control.Feedback type="invalid">{formik.errors.password}</Form.Control.Feedback>
          </Form.Group>

          <Button type="submit" variant="dark" className="w-100">
            Login
          </Button>
        </Form>
      </div>
    </Container>
  )
}

export default LoginPage
