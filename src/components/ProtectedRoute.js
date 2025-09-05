import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import Login from './Auth/Login'

const ProtectedRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!user) {
    return <Login onLoginSuccess={() => window.location.reload()} />
  }

  if (!isAdmin) {
    return (
      <div className="access-denied">
        <div className="access-denied-content">
          <h1>Access Denied</h1>
          <p>You don't have permission to access this system.</p>
          <p>Please contact your administrator.</p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute

