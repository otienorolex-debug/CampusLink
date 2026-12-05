import { useState } from 'react'
import { Send, Image, Mic } from 'lucide-react'

const contacts = [
  { id: 1, name: 'Amina Yusuf', preview: 'Let’s review the demo tomorrow.' },
  { id: 2, name: 'Brian Otieno', preview: 'I sent you the hackathon link.' },
  { id: 3, name: 'React Project Team', preview: 'Amina: The demo is ready for review.' },
]

export default function Messages() {
  const [active, setActive] = useState(contacts[0])
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState([])

  const submit = (event) => {
    event.preventDefault()
    if (!message.trim()) return
    setSent((current) => [...current, message.trim()])
    setMessage('')
  }

  return (
    <section className="space-y-3">
      <h1 className="text-xl font-bold text-gray-900">Messages</h1>
      <div className="flex gap-2 overflow-x-auto">
        {contacts.map((contact) => <button key={contact.id} type="button" onClick={() => setActive(contact)} className={`shrink-0 rounded-lg px-3 py-2 text-left ${active.id === contact.id ? 'bg-brand text-white' : 'border border-gray-200 bg-white'}`}><span className="block text-xs font-bold">{contact.name}</span><span className="block max-w-40 truncate text-[10px] opacity-70">{contact.preview}</span></button>)}
      </div>
      <div className="flex min-h-80 flex-col rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-3 font-bold text-gray-900">{active.name}</div>
        <div className="flex flex-1 flex-col justify-end gap-2 p-3">
          <div className="max-w-[80%] rounded-lg bg-gray-100 p-3 text-sm text-gray-700">{active.preview}</div>
          {sent.map((text, index) => <div key={`${text}-${index}`} className="ml-auto max-w-[80%] rounded-lg bg-brand p-3 text-sm text-white">{text}</div>)}
        </div>
        <form onSubmit={submit} className="flex gap-2 border-t border-gray-100 p-3">
          <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message..." className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-brand" />
          <button type="button" onClick={() => setSent((current) => [...current, '📷 Photo attachment'])} aria-label="Send photo" className="rounded-lg border border-gray-200 p-2 text-gray-500"><Image size={17} /></button>
          <button type="button" onClick={() => setSent((current) => [...current, '🎙 Voice note'])} aria-label="Send voice note" className="rounded-lg border border-gray-200 p-2 text-gray-500"><Mic size={17} /></button>
          <button type="submit" aria-label="Send message" className="rounded-lg bg-brand p-3 text-white"><Send size={17} /></button>
        </form>
      </div>
    </section>
  )
}