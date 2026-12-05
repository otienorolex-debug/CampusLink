import { useState } from 'react'

const communities = [
  { id: 1, name: 'Campus Developers', category: 'Interest', members: 1240, description: 'Learn, build and ship together.' },
  { id: 2, name: 'Women in Tech KE', category: 'Interest', members: 680, description: 'Mentorship and opportunities for women in technology.' },
  { id: 3, name: 'Design Circle', category: 'Interest', members: 432, description: 'UI/UX feedback and creative collaboration.' },
  { id: 4, name: 'University of Nairobi', category: 'School', members: 2180, description: 'Student groups and campus conversations for UoN.' },
  { id: 5, name: 'Kenyatta University', category: 'School', members: 1760, description: 'Connect with students across KU schools and courses.' },
  { id: 6, name: 'JKUAT Students', category: 'School', members: 1520, description: 'Tech, agriculture, engineering and campus collaboration.' },
]

export default function Communities() {
  const [joined, setJoined] = useState([])
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? communities : communities.filter((community) => community.category === category)
  const toggle = (id) => setJoined((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  return (
    <section className="space-y-4">
      <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Find your people</p><h1 className="text-xl font-bold text-gray-900">Communities</h1></div>
      <div className="flex gap-2">{['All', 'School', 'Interest'].map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-3 py-2 text-xs font-bold ${category === item ? 'bg-brand text-white' : 'border border-gray-200 bg-white text-gray-600'}`}>{item}</button>)}</div>
      <div className="grid gap-3">
        {visible.map((community) => (
          <article key={community.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <h2 className="font-bold text-gray-900">{community.name}</h2>
            <p className="mt-1 text-sm text-gray-600">{community.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-gray-500">{community.members.toLocaleString()} members</span>
              <button type="button" onClick={() => toggle(community.id)} className={`rounded-lg px-3 py-2 text-xs font-bold ${joined.includes(community.id) ? 'bg-brand-light text-brand' : 'bg-brand text-white'}`}>{joined.includes(community.id) ? 'Joined' : 'Join'}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}