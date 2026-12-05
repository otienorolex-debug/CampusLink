import { useParams, Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers.js'

export default function Profile() {
  const { id } = useParams()
  const users = useUsers()
  const profile = users.find((user) => user.id === id)

  if (!profile) {
    return <section className="rounded-xl bg-white p-6 text-center"><p className="text-sm text-gray-600">Profile not found.</p><Link to="/discover" className="mt-3 inline-block text-sm font-bold text-brand">Back to discovery</Link></section>
  }

  return (
    <section className="space-y-4">
      <div className="rounded-xl bg-brand p-5 text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-xl font-bold text-brand">
          {profile.name.split(' ').map((name) => name[0]).join('').slice(0, 2)}
        </div>
        <h1 className="mt-3 text-xl font-bold">{profile.name}</h1>
        <p className="text-sm text-white/80">{profile.course} · {profile.year}</p>
        <p className="text-xs text-gold">{profile.institution}</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h2 className="font-bold text-gray-900">About</h2>
        <p className="mt-2 text-sm text-gray-600">{profile.bio}</p>
        <div className="mt-3 flex flex-wrap gap-2">{profile.skills.map((skill) => <span key={skill} className="rounded-full bg-brand-light px-2 py-1 text-xs font-semibold text-brand">{skill}</span>)}</div>
        <Link to="/messages" className="mt-4 block rounded-lg bg-brand py-2.5 text-center text-sm font-bold text-white">Send message</Link>
      </div>
    </section>
  )
}