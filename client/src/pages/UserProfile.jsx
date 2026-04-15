import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userDetails } from '../services/authApi'

const UserProfile = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }

    const loadProfile = async () => {
      try {
        setLoading(true)
        const data = await userDetails()
        if (data?.user) {
          setUser(data.user)
        } else if (data?.name || data?.email) {
          setUser(data)
        } else {
          setError('Unable to load profile data.')
        }
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || 'Failed to load profile.')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('access_token')
    navigate('/')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 px-6 py-10">
        <div className="mx-auto max-w-4xl rounded-4xl border border-slate-300/30 bg-slate-100/90 p-8 text-slate-700">Loading profile...</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="rounded-4xl border border-slate-300/30 bg-slate-100/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.5)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">User Dashboard</p>
              <h1 className="mt-4 text-3xl font-semibold text-slate-950">Welcome back{user?.name ? `, ${user.name}` : ''}</h1>
              <p className="mt-2 text-slate-600">See your account details and profile information.</p>
            </div>
            <button
              onClick={logout}
              className="rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-red-400"
            >
              Log out
            </button>
          </div>

          {error ? (
            <div className="mt-6 rounded-3xl border border-red-500/40 bg-red-500/10 p-5 text-red-200">
              {error}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-300/30 bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-700">Name</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{user?.name || user?.first_name || 'Unknown'}</p>
              </div>

              <div className="rounded-3xl border border-slate-300/30 bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-700">Email</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{user?.email || 'Unknown'}</p>
              </div>

              <div className="rounded-3xl border border-slate-300/30 bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-700">Role</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{user?.role || 'user'}</p>
              </div>

              <div className="rounded-3xl border border-slate-300/30 bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-700">User ID</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">{user?.id || user?.user_id || 'N/A'}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default UserProfile