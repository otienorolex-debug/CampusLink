import { useState } from 'react'

const initialNotifications = [
  { id: 1, text: 'Amina Yusuf accepted your connect request.', type: 'Connect', time: '5 min ago', read: false },
  { id: 2, text: 'New comment on your teammate post.', type: 'Comment', time: '32 min ago', read: false },
  { id: 3, text: 'A new hackathon matches your skills.', type: 'Opportunity', time: '2 hrs ago', read: true },
]

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const unread = notifications.filter((item) => !item.read).length

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Updates</p><h1 className="text-xl font-bold text-gray-900">Notifications</h1></div>
        {unread > 0 && <button type="button" onClick={() => setNotifications((items) => items.map((item) => ({ ...item, read: true })))} className="text-xs font-bold text-brand">Mark all read</button>}
      </div>
      <div className="space-y-2">
        {notifications.map((item) => (
          <button key={item.id} type="button" onClick={() => setNotifications((items) => items.map((entry) => entry.id === item.id ? { ...entry, read: true } : entry))} className={`w-full rounded-xl border p-4 text-left ${item.read ? 'border-gray-200 bg-white' : 'border-brand/20 bg-brand-light'}`}>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase text-brand">{item.type}</span>
              <span className="text-[10px] text-gray-500">{item.time}</span>
            </div>
            <p className="mt-1 text-sm text-gray-800">{item.text}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
