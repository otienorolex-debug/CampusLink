import { useState } from 'react'
import { Search } from 'lucide-react'
import ProfileCard from '../components/ProfileCard.jsx'
import { useUsers } from '../hooks/useUsers.js'

export default function Connect() {
  const users = useUsers()
  const [query, setQuery] = useState('')
  const filtered = users.filter((user) =>
    `${user.name} ${user.course} ${user.institution} ${user.skills.join(' ')}`
      .toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand">Student network</p>
        <h2 className="text-xl font-bold text-gray-900">Discover people</h2>
      </div>
      <label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3">
        <Search size={17} className="text-gray-400" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search skills, courses or campus" className="w-full py-3 text-sm outline-none" />
      </label>
      <div className="grid gap-3">
        {filtered.map((profile) => <ProfileCard key={profile.id} profile={profile} />)}
        {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-gray-500">No students match your search.</p>}
      </div>
    </section>
  )
}
