import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Pages
import LoginPage from './pages/Login.jsx'
import RegisterPage from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'
import LandingPage from './pages/Landing.jsx'
import AddFoundItems from './pages/AddFound.jsx'
import AddLostItems from './pages/AddLost.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import UserProfile from './pages/UserProfile.jsx'
import ItemsPage from './pages/Items.jsx'
import Search from './pages/Search.jsx'
import Match from './pages/Match.jsx'
import MyItems from './pages/MyItems.jsx'

// Route Wrappers
import PrivateRoute from './components/routes/PrivateRoute.jsx'
import AdminRoute from './components/routes/AdminRoute.jsx'
import PublicRoute from './components/routes/PublicRoute.jsx'

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <main className="mx-auto max-w-7xl p-4">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

          {/* User Protected Routes */}
          <Route path="/user" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><UserProfile /></PrivateRoute>} />
          <Route path="/addlost" element={<PrivateRoute><AddLostItems /></PrivateRoute>} />
          <Route path="/addfound" element={<PrivateRoute><AddFoundItems /></PrivateRoute>} />
          <Route path="/items" element={<PrivateRoute><ItemsPage /></PrivateRoute>} />
          <Route path="/search" element={<PrivateRoute><Search /></PrivateRoute>} />
          <Route path="/match" element={<PrivateRoute><Match /></PrivateRoute>} />
          <Route path="/myitems" element={<PrivateRoute><MyItems /></PrivateRoute>} />

          {/* Catch All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App