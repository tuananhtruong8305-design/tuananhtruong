import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AboutPage from './components/About/AboutPage'
import LoginPage from './components/Auth/LoginPage'
import ProtectedRoute from './components/Auth/ProtectedRoute'
import CheckoutPage from './components/Checkout/CheckoutPage'
import OrderSuccessPage from './components/Checkout/OrderSuccessPage'
import ContactPage from './components/Contact/ContactPage'
import DashboardPage from './components/Dashboard/DashboardPage'
import AppNavbar from './components/Navbar/AppNavbar'
import ProductContainer from './components/Products/ProductContainer'

function App() {
  return (
    <div className="app-shell">
      <AppNavbar />
      <main>
        <Routes>
          <Route path="/" element={<ProductContainer />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
