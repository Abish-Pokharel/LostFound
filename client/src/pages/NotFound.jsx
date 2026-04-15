import React from 'react'

const NotFound = () => {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl rounded-4xl border border-slate-300/30 bg-slate-100/95 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.45)] backdrop-blur-xl">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-800">Oops!</p>
          <h1 className="mt-6 text-6xl font-extrabold text-slate-950">404</h1>
          <p className="mt-4 text-xl font-semibold text-slate-500">Page not found</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            The page you are looking for does not exist or has been moved.
          </p>
          <a
            href="/"
            className="mt-10 inline-flex rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
          >
            Back to homepage
          </a>
        </div>
      </div>
    </main>
  )
}

export default NotFound