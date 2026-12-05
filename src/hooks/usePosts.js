import { useState } from 'react'

const STORAGE_KEY = 'campuslink-posts'

const starterPosts = [
  {
    id: 'post-1',
    authorId: '1',
    author: 'Amina Yusuf',
    institution: 'University of Nairobi',
    course: 'Computer Science',
    time: '12 min',
    type: 'Project',
    content: 'Building a student meal-sharing app for our campus. Looking for a React Native developer and one research-minded teammate.',
    likes: 18,
    comments: 5,
    school: 'University of Nairobi',
    commentItems: [],
    saved: false,
  },
  {
    id: 'post-2',
    authorId: '2',
    author: 'Brian Otieno',
    institution: 'Strathmore University',
    course: 'Software Engineering',
    time: '1 hr',
    type: 'Opportunity',
    content: 'The Nairobi innovation hackathon applications close Friday. I have space in a team for a UI/UX designer!',
    likes: 31,
    comments: 9,
    school: 'Strathmore University',
    commentItems: [],
    saved: false,
  },
  {
    id: 'post-3',
    authorId: '3',
    author: 'Wanjiku Njeri',
    institution: 'Kenyatta University',
    course: 'Journalism',
    time: '3 hrs',
    type: 'Question',
    content: 'Has anyone taken the digital storytelling elective? Would love to hear what the final project looks like.',
    likes: 7,
    comments: 12,
    school: 'Kenyatta University',
    commentItems: [],
    saved: false,
  },
]

export function usePosts() {
  const [posts, setPosts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || starterPosts
    } catch {
      return starterPosts
    }
  })

  const save = (nextPosts) => {
    setPosts(nextPosts)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPosts))
  }

  const createPost = (post) => {
    const nextPost = {
      id: `post-${Date.now()}`,
      time: 'Just now',
      likes: 0,
      comments: 0,
      ...post,
    }
    save([nextPost, ...posts])
    return nextPost
  }

  const toggleLike = (postId) => {
    save(posts.map((post) => post.id === postId
      ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }
      : post))
  }

  const toggleSave = (postId) => {
    save(posts.map((post) => post.id === postId ? { ...post, saved: !post.saved } : post))
  }

  const addComment = (postId, text) => {
    if (!text.trim()) return
    save(posts.map((post) => post.id === postId
      ? {
          ...post,
          comments: post.comments + 1,
          commentItems: [...(post.commentItems || []), { id: `comment-${Date.now()}`, text: text.trim() }],
        }
      : post))
  }

  return { posts, createPost, toggleLike, toggleSave, addComment }
}