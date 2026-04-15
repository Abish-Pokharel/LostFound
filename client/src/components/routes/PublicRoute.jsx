import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from "../../context/AuthContext"

const PublicRoute = ({ children }) => {
  const { token, role, loading } = useContext(AuthContext)
  
  if (loading) return <div>Loading...</div>
  
  if (token) {
    return <Navigate to={role === 'admin' ? "/admin" : "/user"} replace />
  }

  return children
}

export default PublicRoute
