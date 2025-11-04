import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">CalmSpace</Link>
        <div className="space-x-4">
          <Link to="/journal">Journal</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/forum">Forum</Link>
          <Link to="/auth" className="ml-4 px-3 py-1 border rounded">Sign in</Link>
        </div>
      </div>
    </nav>
  )
}
