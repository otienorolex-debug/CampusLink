/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'campuslink-auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null
    } catch {
      return null
    }
  })

  const login = (email, name = '') => {
    const displayName = name || email.split('@')[0].replace(/[._-]+/g, ' ')
    const nextUser = {
      id: 'me',
      name: displayName.replace(/\b\w/g, (letter) => letter.toUpper()),
      email,
      institution: 'Kenyatta University',
      course: 'Computer Science',
      year: 'Year 3',
      skills: ['React', 'UI/UX', 'Python'],
      bio: 'Building useful things with students across Kenya.',
      lookingFor: ['Teammate', 'Mentor'],
      verified: email.toLowerCase().includes('.ac.ke') || email.toLowerCase().includes('@student'),
      verificationStatus: email.toLowerCase().includes('.ac.ke') ? 'verified' : 'pending_manual_review',
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const signup = ({ name, email, institution, course, year }) => {
    const nextUser = {
      id: 'me',
      name,
      email,
      institution,
      course,
      year,
      skills: [],
      bio: '',
      lookingFor: [],
      verified: email.toLowerCase().includes('.ac.ke'),
      verificationStatus: email.toLowerCase().includes('.ac.ke') ? 'verified' : 'pending_manual_review',
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const updateProfile = (updates) => {
    setUser((current) => {
      const nextUser = { ...current, ...updates }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
      return nextUser
    })
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}