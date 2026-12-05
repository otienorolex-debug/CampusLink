import { CalendarDays, MapPin, ExternalLink } from 'lucide-react'

export default function OpportunityCard({ opportunity }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full bg-gold/20 px-2 py-1 text-[10px] font-bold uppercase text-amber-800">{opportunity.category}</span>
          {opportunity.sponsored && <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600">Sponsored</span>}
          <h3 className="mt-2 font-bold text-gray-900">{opportunity.title}</h3>
          <p className="text-sm text-brand">{opportunity.organization}</p>
        </div>
        {opportunity.featured && <span className="text-xs font-bold text-gold">Featured</span>}
      </div>
      <p className="mt-3 text-sm leading-5 text-gray-600">{opportunity.description}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><MapPin size={13} /> {opportunity.location}</span>
        <span className="flex items-center gap-1"><CalendarDays size={13} /> Deadline: {opportunity.deadline}</span>
      </div>
      <a href={opportunity.url || '#'} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-brand py-2 text-sm font-bold text-brand hover:bg-brand-light">
        View opportunity <ExternalLink size={15} />
      </a>
    </article>
  )
}