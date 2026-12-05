import { useState } from 'react'

const resources = [
  { id: 1, title: 'Data Structures revision notes', course: 'Computer Science', format: 'PDF', downloads: 284 },
  { id: 2, title: 'Calculus II practice pack', course: 'Engineering', format: 'PDF', downloads: 196 },
  { id: 3, title: 'Business case analysis guide', course: 'Business', format: 'Document', downloads: 141 },
]

export default function Resources() {
  const [saved, setSaved] = useState([])
  return (
    <section className="space-y-4">
      <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Learning library</p><h1 className="text-xl font-bold text-gray-900">Study resources</h1></div>
      <div className="grid gap-3">
        {resources.map((resource) => (
          <article key={resource.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div><h2 className="font-bold text-gray-900">{resource.title}</h2><p className="mt-1 text-xs text-gray-500">{resource.course} · {resource.format} · {resource.downloads} downloads</p></div>
              <button type="button" onClick={() => setSaved((items) => items.includes(resource.id) ? items.filter((id) => id !== resource.id) : [...items, resource.id])} className={`shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${saved.includes(resource.id) ? 'bg-brand-light text-brand' : 'border border-brand text-brand'}`}>{saved.includes(resource.id) ? 'Saved' : 'Save'}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
