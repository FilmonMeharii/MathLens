import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function SignUp(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/auth/signup', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (data.token) {
        const user = { ...data.user, name }
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(user))
        nav('/profile')
      } else {
        alert(data.error || 'Signup failed')
      }
    } catch (err) {
      console.error(err)
      alert('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <form onSubmit={submit} className="card max-w-md w-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold">ML</div>
          <div>
            <h2 className="text-xl font-semibold">Create your account</h2>
            <div className="text-sm text-slate-500">Students in grades 1–6 — pick interests and start practicing</div>
          </div>
        </div>

        <label className="block mt-1">Name</label>
        <input className="form-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
        <label className="block mt-2">Email</label>
        <input className="form-input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        <label className="block">Password</label>
        <input className="form-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-slate-500">Already have an account? <a className="text-sky-600" href="/">Log in</a></div>
          <div>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Signing...' : 'Sign up'}</button>
          </div>
        </div>
      </form>
    </div>
  )
}
