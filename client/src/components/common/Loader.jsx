import React from 'react'

const Loader = () => {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent" />
    </div>
  )
}

export default Loader
