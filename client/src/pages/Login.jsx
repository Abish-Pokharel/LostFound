import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/authApi.js'
import logo from '../assets/logo.png'
import Navbar from '../components/common/Navbar.jsx'
import { AuthContext } from '../context/AuthContext.jsx'

const LoginPage = () => {

  const navigate = useNavigate()

  const { loginAuth } = useContext(AuthContext)

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    })
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()
    console.log('Login payload:', formData)

    try {
      const response = await login(formData)
      console.log('Login response:', response)

      if (response?.token) {
        loginAuth(response.user, response.token, response.user?.role)
        
        if (response.user?.role === 'admin') {
          navigate('/admin', { replace: true })
        } else {
          navigate('/user', { replace: true })
        }
        console.log("Login Successful...")
      } else {
        console.log('Login failed, invalid response:', response)
      }
    } catch (error) {
      console.log('Login error:', error.response?.data || error.message)
    }
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-100 text-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-c[2rem] border border-slate-300/30 bg-slate-100/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.6)] backdrop-blur-xl">
        <div className="mb-8 text-center">
          {/* Logo */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-200/80 shadow-inner shadow-cyan-500/20 overflow-hidden">
            <img
              src={logo}
              alt="Lost and Found logo"
              className="h-full w-full object-cover scale-125"
            />
          </div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Welcome back</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-950">Sign in to your account</h1>
          <p className="mt-3 text-sm text-slate-600">Use your email and password to continue.</p>
        </div>
        <form className="space-y-6" onSubmit={onFormSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="viratkohli@gmail.com"
              className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
            <div className="relative mt-2">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 pr-14 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="text-[10px] uppercase tracking-wider font-semibold">{showPassword ? 'HIDE' : 'SHOW'}</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            Sign in
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-700">
          Don't have an account?{' '}
          <a href="/register" className="font-medium text-cyan-400 hover:text-cyan-300">Create one</a>
        </div>
      </div>
      </div>
    </>
  )
}

export default LoginPage