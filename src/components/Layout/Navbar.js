import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>Employee Management System</h1>
        </div>
        
        <div className="navbar-user">
          <div className="user-info">
            <span className="user-email">{user?.email}</span>
            <span className="user-role">Administrator</span>
          </div>
          <button 
            className="sign-out-btn"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

