import { Link } from 'react-router-dom'
import { MapPin, UserPlus, Check, ShieldAlert } from 'lucide-react'
import { useState } from 'react'

export default function ProfileCard({ profile }) {
  const [connected, setConnected] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [reported, setReported] = useState(false)
  const initials = profile.name.split(' ').map((name) => name[0]).join('').slice(0, 2)

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{initials}</div>
        <div className="min-w-0 flex-1">
          <Link to={`/profile/${profile.id}`} className="font-bold text-gray-900 hover:text-brand">{profile.name}</Link>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500"><MapPin size={12} /> {profile.institution}</p>
          <p className="text-xs text-gray-600">{profile.course} · {profile.year}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-5 text-gray-700">{profile.bio}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {profile.skills.map((skill) => (
          <span key={skill} className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-700">{skill}</span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setConnected((value) => !value)}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-bold ${connected ? 'bg-brand-light text-brand' : 'bg-brand text-white'}`}
      >
        {connected ? <Check size={16} /> : <UserPlus size={16} />}
        {connected ? 'Connected' : 'Connect'}
      </button>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => setReported(true)} className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-xs text-gray-500">
          <ShieldAlert size={13} /> {reported ? 'Reported' : 'Report'}
        </button>
        <button type="button" onClick={() => setBlocked((value) => !value)} className="flex-1 rounded-lg bg-gray-50 py-2 text-xs text-gray-500">{blocked ? 'Blocked' : 'Block'}</button>
      </div>
    </article>
  )
}