import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../hooks/usePosts.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Post() {
  const [type, setType] = useState('Project')
  const [content, setContent] = useState('')
  const [skillNeeded, setSkillNeeded] = useState('')
  const { createPost } = usePosts()
  const { user } = useAuth()
  const navigate = useNavigate()

  const submit = (event) => {
    event.preventDefault()
    if (!content.trim()) return
    createPost({
      authorId: user?.id || 'guest',
      author: user?.name || 'Campus Member',
      institution: user?.institution || 'Kenyatta University',
      course: user?.course || 'Student',
      type,
      content: content.trim(),
      school: user?.institution || 'Kenyatta University',
      skillNeeded: type === 'Teammate request' ? skillNeeded.trim() : '',
    })
    setContent('')
    navigate('/')
  }

  return (
    <section>
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wider text-brand">Share with campus</p>
        <h2 className="text-xl font-bold text-gray-900">Create a post</h2>
      </div>
      <form onSubmit={submit} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <label className="text-xs font-bold text-gray-700">Post type</label>
        <select value={type} onChange={(event) => setType(event.target.value)} className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand">
          <option>Project</option>
          <option>Question</option>
          <option>Opportunity</option>
          <option>Win</option>
          <option>Teammate request</option>
        </select>
        {type === 'Teammate request' && (
          <label className="mt-4 block text-xs font-bold text-gray-700">Skill needed
            <input value={skillNeeded} onChange={(event) => setSkillNeeded(event.target.value)} placeholder="e.g. UI/UX, React, Accounting" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" />
          </label>
        )}
        <label className="mt-4 block text-xs font-bold text-gray-700" htmlFor="post-content">What do you want to share?</label>
        <textarea id="post-content" value={content} onChange={(event) => setContent(event.target.value)} rows={7} maxLength={500} placeholder="Share an idea, ask a question or find a teammate..." className="mt-2 w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-brand" />
        <div className="mt-1 text-right text-xs text-gray-400">{content.length}/500</div>
        <button type="submit" disabled={!content.trim()} className="mt-3 w-full rounded-lg bg-brand py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Publish post</button>
      </form>
    </section>
  )
}
