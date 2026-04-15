import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from "../../context/AuthContext"

const AdminRoute = ({ children }) => {
  const { token, role, loading } = useContext(AuthContext)
  
  if (loading) return <div>Loading...</div>
  
  if (!token) return <Navigate to="/login" replace />
  
  return role === 'admin' ? children : <Navigate to="/user" replace />
}

export default AdminRoute
