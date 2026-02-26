import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Navigation.css'

function Navigation() {
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)

    // Listen for storage changes
    const handleStorageChange = () => {
      const updatedUser = JSON.parse(localStorage.getItem('currentUser'))
      setCurrentUser(updatedUser)
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">MyApp</Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/help" className="nav-link">Help</Link>
          </li>
          {currentUser ? (
            <>
              <li className="nav-item">
                <Link to="/users" className="nav-link">Users</Link>
              </li>
              <li className="nav-item user-info">
                <span className="user-name">{currentUser.name}</span>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/reg" className="nav-link">Register</Link>
              </li>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Login</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
