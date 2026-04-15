import React from 'react'
import Navbar from '../components/common/Navbar.jsx'

const MyItems = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-semibold mb-6">My Items & Claims</h1>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-600">Your reported items and claims will appear here...</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default MyItems
