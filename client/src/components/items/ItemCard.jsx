import React from 'react'

const STATUS_STYLES = {
  lost: 'bg-red-100 text-red-600',
  found: 'bg-green-100 text-green-600',
  claimed: 'bg-blue-100 text-blue-600',
}

const ItemCard = ({ item, onClaim }) => {
  const { title, description, category, location, status, image } = item || {}
  const date = item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'
  const statusKey = status?.toLowerCase()
  const badgeStyle = STATUS_STYLES[statusKey] || 'bg-slate-200 text-slate-600'

  return (
    <article className="rounded-3xl border border-slate-700 bg-slate-100 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex flex-col gap-4">
      {image && (
        <div className="overflow-hidden rounded-2xl">
          <img src={image} alt={title} className="h-48 w-full object-cover" />
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-200/60 px-4 py-3">
          <span className="block text-[11px] uppercase tracking-[0.35em] text-slate-500">Category</span>
          <span className="mt-1 block text-sm font-medium text-slate-950">{category}</span>
        </div>
        <div className="rounded-2xl bg-slate-200/60 px-4 py-3">
          <span className="block text-[11px] uppercase tracking-[0.35em] text-slate-500">Location</span>
          <span className="mt-1 block text-sm font-medium text-slate-950">{location}</span>
        </div>
        <div className="rounded-2xl bg-slate-200/60 px-4 py-3">
          <span className="block text-[11px] uppercase tracking-[0.35em] text-slate-500">Status</span>
          <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${badgeStyle}`}>
            {status}
          </span>
        </div>
        <div className="rounded-2xl bg-slate-200/60 px-4 py-3">
          <span className="block text-[11px] uppercase tracking-[0.35em] text-slate-500">Date</span>
          <span className="mt-1 block text-sm font-medium text-slate-950">{date}</span>
        </div>
      </div>

      <button
        onClick={() => onClaim(item)}
        disabled={statusKey === 'claimed'}
        className="mt-auto w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
      >
        {statusKey === 'claimed' ? 'Already Claimed' : 'Claim Item'}
      </button>
    </article>
  )
}

export default ItemCard
