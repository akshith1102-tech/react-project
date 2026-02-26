import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Home.css'

function Home() {
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'))
    setCurrentUser(user)
  }, [])

  return (
    <div className="home-container">
      <h1>Welcome to My App</h1>
      <p>This is a modern React application with routing using React Router.</p>
      {currentUser ? (
        <p className="user-greeting">Hello, <strong>{currentUser.name}</strong>! 👋</p>
      ) : null}
      <div className="button-group">
        <Link to="/about" className="btn btn-primary">Learn About Us</Link>
        <Link to="/help" className="btn btn-secondary">Get Help</Link>
        {currentUser ? (
          <Link to="/users" className="btn btn-success">View All Users</Link>
        ) : (
          <>
            <Link to="/reg" className="btn btn-success">Register</Link>
            <Link to="/login" className="btn btn-info">Login</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Home
