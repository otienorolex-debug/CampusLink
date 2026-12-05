import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = (event) => {
    event.preventDefault()
    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.')
      return
    }
    login(email.trim())
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-sm py-8">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-brand">Welcome back</h1>
        <p className="mt-1 text-sm text-gray-500">Connect with your campus community.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-xs font-bold text-gray-700">Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-brand" placeholder="you@campus.ac.ke" />
          </label>
          <label className="block text-xs font-bold text-gray-700">Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-brand" placeholder="At least 6 characters" />
          </label>
          {error && <p className="rounded-lg bg-red-50 p-2 text-xs text-red-600">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-brand py-3 text-sm font-bold text-white">Log in</button>
        </form>
        <p className="mt-5 text-center text-sm text-gray-600">New to CampusLink? <Link to="/signup" className="font-bold text-brand">Create account</Link></p>
      </div>
    </section>
  )
}