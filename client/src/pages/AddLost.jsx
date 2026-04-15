import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addLostItem } from '../services/itemApi'

const AddLostItems = () => {
  const navigate = useNavigate()
  useEffect(() => {
    const token = localStorage.getItem('token') || localStorage.getItem('access_token')
    if (!token) {
      navigate('/login')
    }
  }, [navigate])
  const [formData, setFormData] = useState({
    item_name: '',
    category: '',
    description: '',
    location: '',
    lost_date: '',
    image: null
  })
  const handleChange = (e) => {
    const { name, type, value, files } = e.target
    const fieldValue = type === 'file' ? files?.[0] ?? null : value
    setFormData({
      ...formData,
      [name]: fieldValue,
    })
  }

  const onFormSubmit = async (e) => {
    e.preventDefault()

    try {
      const payload = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          payload.append(key, value)
        }
      })

      console.log('Formdata:', formData)
      const response = await addLostItem(payload)
      console.log('Lost item saved:', response)
      navigate('/user')
    } catch (error) {
      console.error('Error adding lost item:', error)
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto w-full max-w-3xl rounded-4xl border border-slate-300/30 bg-slate-100/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.5)] backdrop-blur-xl">
        <div className="mb-8">
          <button onClick={() => navigate('/user')} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to Dashboard
          </button>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-800">Lost Item</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-950">Report a Lost Item</h1>
          <p className="mt-3 text-slate-600">Provide the item details below so it can be matched and returned.</p>
        </div>

        <form onSubmit={onFormSubmit} className="space-y-6">
          <div>
            <label htmlFor="itemName" className="block text-sm font-medium text-slate-700">Item Name</label>
            <input
              id="itemName"
              value={formData.item_name}
              onChange={handleChange}
              name="item_name"
              type="text"
              placeholder="e.g. Black backpack"
              className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">Category</label>
            <select
              id="category"
              value={formData.category}
              onChange={handleChange}
              name="category"
              className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
            >
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="documents">Documents</option>
              <option value="accessories">Accessories</option>
              <option value="clothing">Clothing</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={handleChange}
              name="description"
              rows="4"
              placeholder="Describe what the item looks like and any identifying details"
              className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-700">Location</label>
              <input
                id="location"
                value={formData.location}
                onChange={handleChange}
                name="location"
                type="text"
                placeholder="e.g. Library entrance"
                className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
              />
            </div>
            <div>
              <label htmlFor="lostDate" className="block text-sm font-medium text-slate-700">Lost Date</label>
              <input
                id="lostDate"
                value={formData.lost_date}
                onChange={handleChange}
                name="lost_date"
                type="date"
                className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none ring-1 ring-slate-700/60 transition focus:border-cyan-400 focus:ring-cyan-400/40"
              />
            </div>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-slate-700">Upload image</label>
            <input
              id="image"
              onChange={handleChange}
              name="image"
              type="file"
              accept="image/*"
              className="mt-2 w-full rounded-2xl border border-slate-700/80 bg-slate-100 px-4 py-3 text-sm text-slate-950 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-950"
            />
          </div>

          <button
            type="submit"
            onSubmit={onFormSubmit}

            className="w-full rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            Submit lost item
          </button>
        </form>
      </div>
    </main>
  )
}

export default AddLostItems
