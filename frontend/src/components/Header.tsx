import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header(){
  const nav = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    nav('/')
    window.location.reload()
  }

  return (
    <header className="header fade-in flex items-center justify-between">
      <div>
        <Link to="/" className="text-2xl font-bold text-slate-800">MathLens</Link>
        <div className="text-sm text-slate-500">Personalized math practice</div>
      </div>
      <nav className="flex items-center gap-4">
        <Link to="/practice" className="nav-link">Practice</Link>
        <Link to="/admin" className="nav-link">Admin</Link>
        {user?.email ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-700">{user.email}</div>
            <button className="text-sm text-slate-500 hover:underline" onClick={logout}>Log out</button>
          </div>
        ) : (
          <Link to="/signup" className="text-sm text-slate-600">Sign up</Link>
        )}
      </nav>
    </header>
  )
}
