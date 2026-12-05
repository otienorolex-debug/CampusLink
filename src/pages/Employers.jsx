const employers = [
  { id: 1, name: 'Safaricom PLC', industry: 'Telecommunications', roles: 8, description: 'Digital, engineering, graduate and internship opportunities across Kenya.' },
  { id: 2, name: 'Nairobi Innovation Hub', industry: 'Technology', roles: 3, description: 'Startup, software and product roles for emerging talent.' },
]

export default function Employers() {
  return (
    <section className="space-y-4">
      <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Recruitment partners</p><h1 className="text-xl font-bold text-gray-900">Employer pages</h1></div>
      <div className="grid gap-3">
        {employers.map((employer) => (
          <article key={employer.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <h2 className="font-bold text-gray-900">{employer.name}</h2>
            <p className="mt-1 text-xs font-semibold text-brand">{employer.industry} · {employer.roles} open roles</p>
            <p className="mt-2 text-sm text-gray-600">{employer.description}</p>
            <button type="button" onClick={() => window.alert(`Showing opportunities from ${employer.name}`)} className="mt-4 w-full rounded-lg border border-brand py-2.5 text-sm font-bold text-brand">View roles</button>
          </article>
        ))}
      </div>
    </section>
  )
}
