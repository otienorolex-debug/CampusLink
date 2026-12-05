import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', institution: '', course: '', year: 'Year 1' })
  const [error, setError] = useState('')
  const { signup } = useAuth()
  const navigate = useNavigate()

  const submit = (event) => {
    event.preventDefault()
    if (Object.entries(form).some(([key, value]) => key !== 'year' && !value.trim())) {
      setError('Please complete all required fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    signup(form)
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-sm py-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-brand">Join CampusLink</h1>
        <p className="mt-1 text-sm text-gray-500">Create your student profile.</p>
        <form onSubmit={submit} className="mt-5 space-y-3">
          {[
            ['name', 'Full name', 'text', 'Your name'],
            ['email', 'Email', 'email', 'you@campus.ac.ke'],
            ['password', 'Password', 'password', 'At least 6 characters'],
            ['institution', 'University / college', 'text', 'e.g. Kenyatta University'],
            ['course', 'Course', 'text', 'e.g. Computer Science'],
          ].map(([field, label, type, placeholder]) => (
            <label key={field} className="block text-xs font-bold text-gray-700">{label}
              <input type={type} value={form[field]} onChange={(event) => setForm({ ...form, [field]: event.target.value })} placeholder={placeholder} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-brand" />
            </label>
          ))}
          <label className="block text-xs font-bold text-gray-700">Year
            <select value={form.year} onChange={(event) => setForm({ ...form, year: event.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-brand">
              {['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Postgraduate'].map((year) => <option key={year}>{year}</option>)}
            </select>
          </label>
          {error && <p className="rounded-lg bg-red-50 p-2 text-xs text-red-600">{error}</p>}
          <p className="rounded-lg bg-brand-light p-3 text-xs leading-5 text-brand">
            School email domains are verified automatically. Colleges and TVETs without school email use manual identity review after sign-up.
          </p>
          <button type="submit" className="w-full rounded-lg bg-brand py-3 text-sm font-bold text-white">Create account</button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">Already a member? <Link to="/login" className="font-bold text-brand">Log in</Link></p>
      </div>
    </section>
  )
}