import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react'
import { useState } from 'react'

export default function PostCard({ post, onLike, onSave, onComment }) {
  const [copied, setCopied] = useState(false)
  const [commentOpen, setCommentOpen] = useState(false)
  const [comment, setComment] = useState('')
  const initials = post.author.split(' ').map((name) => name[0]).join('').slice(0, 2)

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${post.author}: ${post.content}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-bold text-brand">{initials}</div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-gray-900">{post.author}</h3>
              <p className="truncate text-xs text-gray-500">{post.course} · {post.institution}</p>
            </div>
            <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-600">{post.time}</span>
          </div>
          <span className="mt-3 inline-block rounded-full bg-brand-light px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">{post.type}</span>
          <p className="mt-2 text-sm leading-6 text-gray-800">{post.content}</p>
          <div className="mt-4 flex items-center gap-5 border-t border-gray-100 pt-3">
            <button type="button" onClick={() => onLike(post.id)} className={`flex items-center gap-1 text-xs ${post.liked ? 'font-bold text-red-500' : 'text-gray-500'}`} aria-label="Like post">
              <Heart size={17} fill={post.liked ? 'currentColor' : 'none'} /> {post.likes}
            </button>
            <button type="button" onClick={() => setCommentOpen((value) => !value)} className="flex items-center gap-1 text-xs text-gray-500" aria-label="Comment on post">
              <MessageCircle size={17} /> {post.comments}
            </button>
            <button type="button" onClick={() => onSave(post.id)} className={`flex items-center text-xs ${post.saved ? 'text-brand' : 'text-gray-500'}`} aria-label="Save post">
              <Bookmark size={17} fill={post.saved ? 'currentColor' : 'none'} />
            </button>
            <button type="button" onClick={share} className="ml-auto flex items-center gap-1 text-xs text-gray-500" aria-label="Share post">
              <Share2 size={16} /> {copied ? 'Copied' : 'Share'}
            </button>
          </div>
          {commentOpen && (
            <div className="mt-3 space-y-2">
              {(post.commentItems || []).map((item) => (
                <p key={item.id} className="rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-700">{item.text}</p>
              ))}
              <form onSubmit={(event) => { event.preventDefault(); onComment(post.id, comment); setComment('') }} className="flex gap-2">
                <input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Write a comment..." className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-xs outline-none focus:border-brand" />
                <button type="submit" className="rounded-lg bg-brand px-3 text-xs font-bold text-white">Send</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}