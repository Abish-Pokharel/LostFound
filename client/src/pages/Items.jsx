import React, { useState, useEffect } from 'react'
import { getLostItems, getFoundItems, claimItem } from '../services/itemApi'
import toast from 'react-hot-toast'
import ItemCard from '../components/items/ItemCard'

const TABS = ['lost', 'found']

const ItemsPage = () => {
  const [activeTab, setActiveTab] = useState('lost')
  const [items, setItems] = useState({ lost: [], found: [] })
  const [loading, setLoading] = useState(false)
  const [claimingId, setClaimingId] = useState(null)

  useEffect(() => {
    fetchItems(activeTab)
  }, [activeTab])

  const fetchItems = async (tab) => {
    setLoading(true)
    try {
      const data = tab === 'lost' ? await getLostItems() : await getFoundItems()
      setItems(prev => ({ ...prev, [tab]: data || [] }))
    } catch (error) {
      toast.error('Failed to fetch items.')
    } finally {
      setLoading(false)
    }
  }

  const handleClaim = async (item) => {
    const type = activeTab
    setClaimingId(item._id)
    try {
      const response = await claimItem(type, item._id, {})
      if (response) {
        toast.success('Item claimed successfully!')
        fetchItems(activeTab)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to claim item.')
    } finally {
      setClaimingId(null)
    }
  }

  const currentItems = items[activeTab]

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Browse</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">Lost & Found Items</h1>
          <p className="mt-2 text-sm text-slate-600">Find your lost belongings or claim a found item.</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-2xl border border-slate-300 bg-slate-200/60 p-1">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-6 py-2 text-sm font-semibold capitalize transition ${activeTab === tab
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow'
                    : 'text-slate-600 hover:text-slate-950'
                  }`}
              >
                {tab} Items
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
          </div>
        ) : currentItems.length === 0 ? (
          <div className="py-24 text-center text-slate-500">
            No {activeTab} items found.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {currentItems.map(item => (
              <ItemCard
                key={item._id}
                item={item}
                onClaim={handleClaim}
                loading={claimingId === item._id}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default ItemsPage
