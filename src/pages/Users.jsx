import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('currentUser'))
    if (!loggedInUser) {
      alert('Please login to view users')
      navigate('/login')
      return
    }
    setCurrentUser(loggedInUser)

    // Get all users
    const allUsers = JSON.parse(localStorage.getItem('users')) || []
    setUsers(allUsers)
  }, [navigate])

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(user => user.id !== userId)
      setUsers(updatedUsers)
      localStorage.setItem('users', JSON.stringify(updatedUsers))
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    alert('Logged out successfully')
    navigate('/')
  }

  if (!currentUser) {
    return null
  }

  return (
    <div className="users-container">
      <div className="users-header">
        <div>
          <h1>Registered Users</h1>
          <p>Logged in as: <strong>{currentUser.name}</strong></p>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>

      {users.length === 0 ? (
        <div className="no-users">
          <p>No registered users yet</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="password-cell">
                    <span className="password-mask">••••••••</span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="btn btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="users-stats">
        <p>Total Registered Users: <strong>{users.length}</strong></p>
      </div>
    </div>
  )
}

export default Users
