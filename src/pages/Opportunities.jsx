import { useState } from 'react'
import OpportunityCard from '../components/OpportunityCard.jsx'

const opportunities = [
  { id: 1, category: 'Internship', title: 'Software Engineering Intern', organization: 'Safaricom PLC', location: 'Nairobi, Kenya', deadline: '20 Dec 2026', featured: true, sponsored: true, description: 'Work alongside engineering teams building digital products used across Kenya.', url: 'https://www.safaricom.co.ke/careers' },
  { id: 2, category: 'Hackathon', title: 'Build for Kenya 2026', organization: 'Kenya Innovation Week', location: 'Nairobi', deadline: '15 Jan 2027', featured: false, description: 'A two-day challenge for teams creating practical solutions for Kenyan communities.' },
  { id: 3, category: 'Scholarship', title: 'Mastercard Foundation Scholarship', organization: 'University Partner Network', location: 'East Africa', deadline: '30 Jan 2027', featured: true, description: 'Scholarship support for academically talented students with demonstrated leadership.' },
  { id: 4, category: 'Attachment', title: 'ICT Attachment Programme', organization: 'County Innovation Hub', location: 'Mombasa', deadline: '5 Feb 2027', featured: false, description: 'Hands-on attachment experience in software, networks and digital service delivery.' },
]

export default function Opportunities() {
  const [category, setCategory] = useState('All')
  const categories = ['All', 'Internship', 'Hackathon', 'Scholarship', 'Attachment']
  const filtered = category === 'All' ? opportunities : opportunities.filter((item) => item.category === category)

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand">Verified opportunities</p>
        <h2 className="text-xl font-bold text-gray-900">Explore jobs & programmes</h2>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((item) => (
          <button key={item} type="button" onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold ${category === item ? 'bg-brand text-white' : 'border border-gray-200 bg-white text-gray-600'}`}>{item}</button>
        ))}
      </div>
      <div className="grid gap-3">
        {filtered.map((opportunity) => <OpportunityCard key={opportunity.id} opportunity={opportunity} />)}
      </div>
    </section>
  )
}
