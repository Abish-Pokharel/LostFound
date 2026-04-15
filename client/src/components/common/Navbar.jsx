import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from "../../context/AuthContext"

const Navbar = () => {
  const { token, role, logoutAuth } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutAuth()
    navigate('/')
  }

  return (
    <header className="bg-slate-100/95 border-b border-slate-300/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-lg font-semibold uppercase tracking-[0.35em] text-black-300 hover:text-cyan-700 transition"
        >
          LOST AND FOUND
        </Link>

        <div className="flex items-center gap-3">
          {!token ? (
            <>
              <Link
                to="/login"
                className="rounded-2xl border border-cyan-500/40 bg-slate-50 px-5 py-2 text-sm font-medium text-black-300 transition hover:bg-cyan-500/10"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-2xl bg-cyan-200 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to={role === 'admin' ? '/admin' : '/user'}
                className="rounded-2xl border border-cyan-500/40 bg-slate-50 px-5 py-2 text-sm font-medium text-black-300 transition hover:bg-cyan-500/10"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-2xl bg-cyan-200 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
