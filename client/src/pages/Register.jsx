import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../services/authApi'
import toast from 'react-hot-toast'
import logo from '../assets/logo.png'
import Navbar from '../components/common/Navbar.jsx'

const RegisterPage = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    })
  }

  const onFormSubmit = async (e) => {
    try {
      e.preventDefault()
      const response = await register(formData)
      console.log(response)

      if (response) {
        toast.success(response.message || "Registration successful!")
        navigate('/login', { replace: true })
        console.log("Registration Successful...")
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Registration failed. Please try again.")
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
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Get started</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950">Register your account</h1>
            <p className="mt-3 text-sm text-slate-600">Fill the form below to create your account.</p>
          </div>

          <form className="space-y-6" onSubmit={onFormSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                placeholder="Enter your name"
                className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
              />
            </div>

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
              <label htmlFor="role" className="block text-sm font-medium text-slate-700">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 pr-12 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-500 hover:text-slate-800 focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="text-xs font-semibold tracking-wider">{showPassword ? 'HIDE' : 'SHOW'}</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Create account
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-700">
            Already have an account?{' '}
            <a href="/login" className="font-medium text-cyan-400 hover:text-cyan-300">Sign in</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default RegisterPage