import { useState } from 'react'

const events = [
  { id: 1, title: 'Nairobi Student Hackathon', date: '14 Jan 2027', type: 'Hackathon', description: 'Two days of building solutions with student teams.' },
  { id: 2, title: 'Career & Mentorship Meetup', date: '22 Jan 2027', type: 'Mentorship', description: 'Meet mentors from engineering, business and healthcare.' },
  { id: 3, title: 'Campus Ambassadors Forum', date: '3 Feb 2027', type: 'Community', description: 'Lead student communities and run local CampusLink initiatives.' },
]

export default function Events() {
  const [registered, setRegistered] = useState([])
  return (
    <section className="space-y-4">
      <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Campus activities</p><h1 className="text-xl font-bold text-gray-900">Events & mentorship</h1></div>
      <div className="grid gap-3">
        {events.map((event) => (
          <article key={event.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <span className="text-[10px] font-bold uppercase text-amber-700">{event.type}</span>
            <h2 className="mt-1 font-bold text-gray-900">{event.title}</h2>
            <p className="mt-1 text-xs font-semibold text-brand">{event.date}</p>
            <p className="mt-2 text-sm text-gray-600">{event.description}</p>
            <button type="button" onClick={() => setRegistered((items) => items.includes(event.id) ? items.filter((id) => id !== event.id) : [...items, event.id])} className={`mt-4 w-full rounded-lg py-2.5 text-sm font-bold ${registered.includes(event.id) ? 'bg-brand-light text-brand' : 'bg-brand text-white'}`}>{registered.includes(event.id) ? 'Registered' : 'Register'}</button>
          </article>
        ))}
      </div>
    </section>
  )
}
