import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar.jsx'
import logo from '../assets/logo.png'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-100 text-slate-950 px-4 sm:px-6 py-10 sm:py-12">

        {/* Container */}
        <div className="mx-auto w-full max-w-7xl space-y-10 rounded-3xl border border-slate-300/30 bg-slate-100/90 p-6 sm:p-8 md:p-10 shadow-[0_30px_80px_rgba(15,23,42,0.5)] backdrop-blur-xl">

          {/* HEADER */}
          <div className="flex flex-col items-center gap-6 text-center">

            {/* Logo */}
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-slate-200/80 shadow-inner shadow-cyan-500/20 overflow-hidden">
              <img
                src={logo}
                alt="Lost and Found logo"
                className="h-full w-full object-cover scale-125"
              />
            </div>

            {/* Title */}
            <div>
              <p className="text-xs uppercase tracking-[0.8em] text-black-500">
                Smart Lost & Found Platform
              </p>

              <h1 className="mt-4 text-3xl md:text-4xl font-semibold text-slate-950 leading-tight">
                Recover lost items faster with a secure and intelligent system.
              </h1>

              <p className="mt-4 max-w-3xl mx-auto text-sm md:text-base leading-7 text-slate-600">
                Our Lost & Found Management System provides a centralized digital platform
                where users can report lost or found items, upload images, and search for matches
                using advanced filtering. With secure authentication, admin verification, and
                claim request handling, the system ensures transparency, reliability, and faster
                recovery of valuable belongings.
              </p>
            </div>

            {/* ACTION BUTTONS 🔥 */}
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              <button
                onClick={() => navigate('/add-lost')}
                className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition text-sm font-medium"
              >
                Report Lost Item
              </button>

              <button
                onClick={() => navigate('/add-found')}
                className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition text-sm font-medium"
              >
                Report Found Item
              </button>

              <button
                onClick={() => navigate('/search')}
                className="px-5 py-3 rounded-xl bg-slate-200 hover:bg-slate-600 transition text-sm font-medium"
              >
                Search Items
              </button>
            </div>
          </div>

          {/* FEATURES */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* CARD 1 */}
            <div className="rounded-2xl border border-slate-400/30 bg-slate-100/80 p-6 hover:scale-[1.02] transition">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-800">
                Reporting
              </p>

              <h2 className="mt-3 text-xl font-semibold text-slate-950">
                Lost & Found Submission
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Easily report lost or found items by providing detailed descriptions, images,
                category, and location. All entries are securely stored in a centralized system.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="rounded-2xl border border-slate-400/30 bg-slate-100/80 p-6 hover:scale-[1.02] transition">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-800">
                Discovery
              </p>

              <h2 className="mt-3 text-xl font-semibold text-slate-950">
                Smart Search & Matching
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Quickly locate items using intelligent filters such as category, keywords,
                and location to match lost items with found records efficiently.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="rounded-2xl border border-slate-400/30 bg-slate-100/80 p-6 hover:scale-[1.02] transition">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-800">
                Security
              </p>

              <h2 className="mt-3 text-xl font-semibold text-slate-950">
                Verified Claim Process
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Users can submit claim requests with proof, while administrators verify
                and approve them to prevent false claims and ensure secure item recovery.
              </p>
            </div>

          </div>

          {/* EXTRA SECTION */}
          <div className="text-center mt-6">
            <h2 className="text-2xl font-semibold text-slate-950">
              Why Use This System?
            </h2>

            <p className="mt-3 text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
              Traditional lost and found methods are slow and unorganized. This system
              digitalizes the entire process, reduces manual effort, and increases the
              chances of successfully recovering lost items through automation and verification.
            </p>
          </div>

        </div>
      </main>
    </>
  )
}

export default LandingPage