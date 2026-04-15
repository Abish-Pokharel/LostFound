import React, { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPendingItems, approveItem, rejectItem, getLostItems, getFoundItems, deleteItem } from '../services/itemApi'
import { getUsers } from '../services/adminApi'
import { AuthContext } from '../context/AuthContext'

const AdminDashboard = () => {
  const { logoutAuth, user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('items')
  const [pendingItems, setPendingItems] = useState([])
  const [lostItems, setLostItems] = useState([])
  const [foundItems, setFoundItems] = useState([])
  const [users, setUsers] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMessage, setActionMessage] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError('')
        const [pendingData, lost, found, usersData] = await Promise.all([
          getPendingItems(),
          getLostItems(),
          getFoundItems(),
          getUsers()
        ])

        let normalizedPending = []
        if (pendingData) {
          const l = Array.isArray(pendingData.lost) ? pendingData.lost.map(i => ({ ...i, type: 'lost' })) : []
          const f = Array.isArray(pendingData.found) ? pendingData.found.map(i => ({ ...i, type: 'found' })) : []
          normalizedPending = [...l, ...f]
        }

        setPendingItems(normalizedPending)
        setLostItems(Array.isArray(lost) ? lost : [])
        setFoundItems(Array.isArray(found) ? found : [])
        setUsers(Array.isArray(usersData) ? usersData : [])
      } catch (err) {
        setError(err?.response?.data?.message || err?.message || 'Unable to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalPending = pendingItems.length
  const totalClaimed = [...lostItems, ...foundItems].filter(i => i.status === 'claimed' || i.approvalStatus === 'claimed').length
  const totalLost = lostItems.length
  const totalFound = foundItems.length

  const handleApprove = async (type, itemId) => {
    try {
      await approveItem(type, itemId, {})
      setPendingItems(current => current.filter(item => item.id !== itemId && item._id !== itemId))
      setSelectedItem(null)
      setActionMessage(`Approved ${type} item ${itemId}`)
      setTimeout(() => setActionMessage(''), 3000)
    } catch (err) {
      setActionMessage(err?.response?.data?.message || err?.message || 'Approve failed.')
      setTimeout(() => setActionMessage(''), 3000)
    }
  }

  const handleReject = async (type, itemId) => {
    try {
      await rejectItem(type, itemId, {})
      setPendingItems(current => current.filter(item => item.id !== itemId && item._id !== itemId))
      setSelectedItem(null)
      setActionMessage(`Rejected ${type} item ${itemId}`)
      setTimeout(() => setActionMessage(''), 3000)
    } catch (err) {
      setActionMessage(err?.response?.data?.message || err?.message || 'Reject failed.')
      setTimeout(() => setActionMessage(''), 3000)
    }
  }

  const handleDelete = async (type, itemId) => {
    if (!window.confirm(`Are you sure you want to delete this ${type} item?`)) return;
    try {
      await deleteItem(type, itemId);
      if (type === 'lost') {
        setLostItems(current => current.filter(item => item.id !== itemId && item._id !== itemId));
      } else {
        setFoundItems(current => current.filter(item => item.id !== itemId && item._id !== itemId));
      }
      setActionMessage(`Deleted ${type} item successfully.`);
      setTimeout(() => setActionMessage(''), 3000);
    } catch (err) {
      setActionMessage(err?.response?.data?.message || err?.message || 'Delete failed.');
      setTimeout(() => setActionMessage(''), 3000);
    }
  }

  const handleLogout = () => {
    logoutAuth()
    navigate('/')
  }

  const renderContent = () => {
    if (activeTab === 'items' || activeTab === 'claimed') {
      const allItems = [
        ...lostItems.map(i => ({ ...i, fallbackType: 'lost' })),
        ...foundItems.map(i => ({ ...i, fallbackType: 'found' }))
      ];
      const itemsToRender = activeTab === 'claimed'
        ? allItems.filter(i => i.status === 'claimed' || i.approvalStatus === 'claimed')
        : allItems;
      if (loading) return <div className="text-slate-500">Loading items...</div>
      if (error) return <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-700">{error}</div>
      if (itemsToRender.length === 0) return <div className="rounded-xl border border-slate-300/30 bg-white p-6 text-slate-600">No {activeTab} found.</div>

      return (
        <div className="grid gap-4">
          {itemsToRender.map((item) => {
            const itemId = item.id || item._id || item.itemId || ''
            const type = item.type || item.fallbackType || item.status || item.category || 'item'
            return (
              <article key={itemId} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-cyan-600 font-semibold">{`${type.toString().toUpperCase()} ITEM`}</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">{item.item_name || item.title || item.itemName || item.name || 'Unknown item'}</h2>
                  <p className="mt-1 text-sm text-slate-500 truncate">{item.description || item.details || 'No description provided.'}</p>
                  <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
                    <div><span className="font-medium text-slate-700">Category:</span> {item.category || item.type || 'N/A'}</div>
                    <div><span className="font-medium text-slate-700">Location:</span> {item.location || item.place || 'N/A'}</div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="rounded-xl bg-cyan-50 px-6 py-2.5 text-sm font-semibold text-cyan-600 border border-cyan-200 transition hover:bg-cyan-100"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleDelete((item.type || item.fallbackType || item.category || 'lost').toLowerCase() === 'found' ? 'found' : 'lost', itemId)}
                    className="rounded-xl bg-red-50 px-6 py-2.5 text-sm font-semibold text-red-600 border border-red-200 transition hover:bg-red-100"
                  >
                    Delete Item
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )
    }

    if (activeTab === 'pending') {
      if (loading) return <div className="text-slate-500">Loading pending requests...</div>
      if (error) return <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-700">{error}</div>
      if (pendingItems.length === 0) return <div className="rounded-xl border border-slate-300/30 bg-white p-6 text-slate-600">No pending item requests found.</div>

      return (
        <div className="grid gap-4">
          {pendingItems.map((item) => {
            const itemId = item.id || item._id || item.itemId || ''
            const type = item.type || item.status || item.category || 'lost'
            const user = item.user || item.requestedBy || item.owner || {}
            return (
              <article key={itemId} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-cyan-600 font-semibold">{`${type.toString().toUpperCase()} ITEM`}</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">{item.item_name || item.title || item.itemName || item.name || 'Unknown item'}</h2>
                  <p className="mt-1 text-sm text-slate-500 truncate">{item.description || item.details || 'No description provided.'}</p>
                  <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
                    <div><span className="font-medium text-slate-700">Category:</span> {item.category || item.type || 'N/A'}</div>
                    <div><span className="font-medium text-slate-700">Location:</span> {item.location || item.place || 'N/A'}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="rounded-xl bg-cyan-50 px-6 py-2.5 text-sm font-semibold text-cyan-600 border border-cyan-200 transition hover:bg-cyan-100"
                  >
                    View Details
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )
    }

    if (activeTab === 'users') {
      if (loading) return <div className="text-slate-500">Loading users...</div>
      if (users.length === 0) return <div className="rounded-xl border border-slate-300/30 bg-white p-6 text-slate-600">No users found.</div>

      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <article key={user.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full border-2 border-cyan-100 bg-cyan-50 shadow-sm shrink-0 flex items-center justify-center">
                  <span className="text-cyan-600 font-bold">{user.name ? user.name.substring(0, 2).toUpperCase() : 'US'}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 truncate">{user.name || 'Unknown User'}</h3>
                  <p className="text-sm font-medium text-slate-500 truncate">{user.email || 'No email'}</p>
                  <p className="text-xs font-medium text-slate-400 mt-1 capitalize">Role: {user.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )
    }

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
        Select a tab from the sidebar.
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex h-screen w-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-slate-900 text-slate-300 flex flex-col shadow-2xl">
        <div className="flex h-16 items-center px-6 border-b border-slate-800">
          <span className="text-xl font-bold tracking-wider text-white">ADMIN<span className="text-cyan-400">PANEL</span></span>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-2">
          {['items', 'claimed', 'pending', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${activeTab === tab
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                : 'hover:bg-slate-800 hover:text-white border border-transparent'
                }`}
            >
              {tab === 'pending' ? 'Pending Approvals' :
                tab === 'users' ? 'Registered Users' :
                  tab === 'items' ? 'All Items' : 'Claimed Items'}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-slate-800 text-xs text-slate-500 text-center uppercase tracking-widest">
          Lost & Found System
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50">

        {/* Top Header */}
        <header className="flex h-16 shrink-0 items-center justify-between px-8 bg-white border-b border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
          <div>
            <h1 className="text-xl font-semibold text-slate-800 capitalize">
              {activeTab === 'pending' ? 'Pending Requests' :
                activeTab === 'users' ? 'Registered Users' :
                  activeTab === 'items' ? 'All Items' : 'Claimed Items'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">{user?.name || 'Admin User'}</span>
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-cyan-100 bg-cyan-50 shadow-sm shrink-0 flex items-center justify-center">
              <span className="text-cyan-600 font-bold">{user?.name ? user.name.substring(0, 2).toUpperCase() : 'AD'}</span>
            </div>
          </div>
        </header>

        {/* Action Message Toast */}
        {actionMessage && (
          <div className="absolute top-20 right-8 z-50 rounded-xl bg-slate-800 text-white px-6 py-3 shadow-xl transform transition-all animate-bounce">
            {actionMessage}
          </div>
        )}

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">

          {/* Top 4 Stats Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center text-xl font-bold">!</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Pending Approvals</p>
                <p className="text-2xl font-bold text-slate-800">{totalPending}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl font-bold">✓</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Claimed</p>
                <p className="text-2xl font-bold text-slate-800">{totalClaimed}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-xl font-bold">?</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Lost Items</p>
                <p className="text-2xl font-bold text-slate-800">{totalLost}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-xl font-bold">🔍</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Total Found Items</p>
                <p className="text-2xl font-bold text-slate-800">{totalFound}</p>
              </div>
            </div>
          </div>

          {/* List Area */}
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-4 h-6">
              {activeTab === 'pending' && 'Items Awaiting Review'}
              {activeTab === 'items' && 'All System Items'}
              {activeTab === 'claimed' && 'Claimed Items'}
            </h2>
            {renderContent()}
          </div>

        </div>

        {/* Floating Logout Button */}
        <button
          onClick={handleLogout}
          className="fixed bottom-8 right-8 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-red-600 hover:shadow-red-500/30 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          Logout
        </button>
      </main>

      {/* Modal for Item Details */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <div className="overflow-y-auto w-full">
              {selectedItem.image ? (
                <div className="w-full h-64 bg-slate-100 border-b border-slate-100">
                  <img src={selectedItem.image.startsWith('http') ? selectedItem.image : `http://localhost:3000/uploads/${selectedItem.image}`} alt="item" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-full h-48 bg-slate-50 border-b border-slate-100 flex items-center justify-center flex-col gap-2">
                  <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  <p className="text-sm font-medium text-slate-400">No Image Available</p>
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex rounded-md bg-cyan-50 px-2 py-1 text-xs font-semibold text-cyan-600 uppercase tracking-widest">{(selectedItem.type || selectedItem.fallbackType || selectedItem.status || selectedItem.category || 'item')} ITEM</span>
                  <span className="inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{selectedItem.category || 'Uncategorized'}</span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mb-2">{selectedItem.title || selectedItem.item_name || selectedItem.name || 'Unknown item'}</h2>
                <div className="prose prose-sm text-slate-600 max-w-none mb-6">
                  {selectedItem.description || selectedItem.details || 'No extended description available.'}
                </div>

                <div className="grid grid-cols-2 gap-y-4 gap-x-6 py-5 border-t border-b border-slate-100">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Location</span>
                    <span className="text-sm font-medium text-slate-800">{selectedItem.location || selectedItem.place || 'Unknown'}</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Status</span>
                    <span className="text-sm font-medium text-slate-800 capitalize">{activeTab === 'pending' ? 'Pending Approval' : (selectedItem.status || activeTab)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="rounded-xl px-6 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200"
              >
                Close
              </button>
              {activeTab === 'pending' && (
                <>
                  <button
                    onClick={() => handleReject((selectedItem.type || selectedItem.status || selectedItem.category || 'lost').toLowerCase() === 'found' ? 'found' : 'lost', selectedItem.id || selectedItem._id)}
                    className="rounded-xl bg-red-50 px-6 py-2.5 text-sm font-semibold text-red-600 border border-red-200 transition hover:bg-red-100"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove((selectedItem.type || selectedItem.status || selectedItem.category || 'lost').toLowerCase() === 'found' ? 'found' : 'lost', selectedItem.id || selectedItem._id)}
                    className="rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 shadow-sm shadow-emerald-500/20"
                  >
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
