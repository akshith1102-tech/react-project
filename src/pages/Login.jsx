import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.email || !formData.password) {
      setError('Email and password are required')
      return
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || []

    // Find user
    const user = users.find(u => u.email === formData.email && u.password === formData.password)

    if (!user) {
      setError('Invalid email or password')
      return
    }

    // Store current logged-in user
    localStorage.setItem('currentUser', JSON.stringify(user))
    alert('Login successful!')
    navigate('/')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-primary full-width">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/reg">Register here</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
