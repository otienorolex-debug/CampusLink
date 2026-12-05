import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { Link, useNavigate } from 'react-router-dom'

export default function Me() {
  const { user, updateProfile, logout } = useAuth()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(user || {})
  const navigate = useNavigate()

  if (!user) {
    return (
      <section className="rounded-xl border border-gray-200 bg-white p-6 text-center">
        <h2 className="text-xl font-bold text-gray-900">Your profile</h2>
        <p className="mt-2 text-sm text-gray-600">Sign in to save posts and manage your campus profile.</p>
        <button type="button" onClick={() => navigate('/login')} className="mt-4 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white">Sign in</button>
      </section>
    )
  }

  const save = (event) => {
    event.preventDefault()
    updateProfile(draft)
    setEditing(false)
  }

  return (
    <section className="space-y-4">
      <div className="rounded-xl bg-brand p-5 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-xl font-bold text-brand">
            {user.name.split(' ').map((name) => name[0]).join('').slice(0, 2)}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-white/80">{user.course} · {user.year}</p>
            <p className="text-xs text-gold">{user.institution}</p>
            <p className="mt-1 text-[10px] font-bold uppercase">
              {user.verified ? '✓ Verified student' : 'Manual verification pending'}
            </p>
          </div>
        </div>
      </div>

      {editing ? (
        <form onSubmit={save} className="space-y-3 rounded-xl border border-gray-200 bg-white p-4">
          {['name', 'institution', 'course', 'year', 'bio'].map((field) => (
            <label key={field} className="block text-xs font-bold capitalize text-gray-700">
              {field}
              <input value={draft[field] || ''} onChange={(event) => setDraft({ ...draft, [field]: event.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" />
            </label>
          ))}
          <div className="flex gap-2">
            <button type="button" onClick={() => setEditing(false)} className="flex-1 rounded-lg border border-gray-300 py-2.5 text-sm font-bold">Cancel</button>
            <button type="submit" className="flex-1 rounded-lg bg-brand py-2.5 text-sm font-bold text-white">Save</button>
          </div>
        </form>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <h3 className="font-bold text-gray-900">About</h3>
          <p className="mt-2 text-sm text-gray-600">{user.bio || 'No bio yet.'}</p>
          <p className="mt-3 text-xs font-bold uppercase text-gray-500">Looking for</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {(user.lookingFor?.length ? user.lookingFor : ['Teammate', 'Study buddy']).map((goal) => (
              <span key={goal} className="rounded-full border border-gold px-2 py-1 text-xs font-semibold text-amber-700">{goal}</span>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">{user.skills?.map((skill) => <span key={skill} className="rounded-full bg-brand-light px-2 py-1 text-xs font-semibold text-brand">{skill}</span>)}</div>
          <button type="button" onClick={() => { setDraft(user); setEditing(true) }} className="mt-4 w-full rounded-lg border border-brand py-2.5 text-sm font-bold text-brand">Edit profile</button>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Link to="/communities" className="rounded-xl border border-gray-200 bg-white p-3 text-center text-sm font-bold text-brand">Communities</Link>
        <Link to="/events" className="rounded-xl border border-gray-200 bg-white p-3 text-center text-sm font-bold text-brand">Events</Link>
        <Link to="/resources" className="rounded-xl border border-gray-200 bg-white p-3 text-center text-sm font-bold text-brand">Resources</Link>
        <Link to="/employers" className="rounded-xl border border-gray-200 bg-white p-3 text-center text-sm font-bold text-brand">Employers</Link>
      </div>
      <button type="button" onClick={() => { logout(); navigate('/login') }} className="w-full rounded-lg border border-red-200 py-2.5 text-sm font-bold text-red-600">Sign out</button>
    </section>
  )
}
