import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase } from 'lucide-react'
import PostCard from '../components/PostCard.jsx'
import { usePosts } from '../hooks/usePosts.js'

const opportunities = [
  { title: 'Google Summer of Tech', organization: 'Google', deadline: '18 Dec' },
  { title: 'Safaricom Hook', organization: 'Safaricom', deadline: '22 Dec' },
]

export default function Home() {
  const { posts, toggleLike, toggleSave, addComment } = usePosts()
  const [school, setSchool] = useState('All')
  const [view, setView] = useState('Latest')
  const schools = ['All', ...new Set(posts.map((post) => post.school).filter(Boolean))]
  const visiblePosts = posts
    .filter((post) => school === 'All' || post.school === school)
    .filter((post) => view !== 'Saved' || post.saved)
    .sort((a, b) => view === 'Trending' ? b.likes - a.likes : 0)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Campus feed</p>
          <h2 className="text-xl font-bold text-gray-900">What’s happening</h2>
        </div>
        <Link to="/post" className="rounded-lg bg-brand px-3 py-2 text-sm font-bold text-white">Create post</Link>
      </div>

      <div className="rounded-xl bg-brand p-3 text-white">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold"><Briefcase size={16} className="text-gold" /> Opportunities</span>
          <Link to="/opportunities" className="flex items-center gap-1 text-xs text-gold">View all <ArrowRight size={13} /></Link>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {opportunities.map((item) => (
            <Link key={item.title} to="/opportunities" className="min-w-52 rounded-lg bg-white/10 p-3">
              <p className="truncate text-sm font-bold">{item.title}</p>
              <p className="mt-1 text-xs text-white/75">{item.organization} · {item.deadline}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2 overflow-x-auto">
          {schools.map((item) => (
            <button key={item} type="button" onClick={() => setSchool(item)} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${school === item ? 'bg-brand text-white' : 'border border-gray-200 bg-white text-gray-600'}`}>{item}</button>
          ))}
        </div>
        <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
          {['Latest', 'Trending', 'Saved'].map((item) => (
            <button key={item} type="button" onClick={() => setView(item)} className={`flex-1 rounded-md py-1.5 text-xs font-bold ${view === item ? 'bg-white text-brand shadow-sm' : 'text-gray-500'}`}>{item}</button>
          ))}
        </div>
        {visiblePosts.map((post) => <PostCard key={post.id} post={post} onLike={toggleLike} onSave={toggleSave} onComment={addComment} />)}
        {visiblePosts.length === 0 && <p className="rounded-xl border border-gray-200 p-6 text-center text-sm text-gray-500">No posts match this view.</p>}
      </div>
    </section>
  )
}
