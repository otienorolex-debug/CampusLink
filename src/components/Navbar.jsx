import { NavLink, useNavigate } from 'react-router-dom'
import { Search, MessageCircle, LogOut, Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="sticky top-0 z-20 border-b-4 border-gold bg-brand px-4 py-3">
      <div className="mx-auto flex max-w-md items-center justify-between">
        <button type="button" onClick={() => navigate('/')} className="text-left">
          <span className="block text-lg font-bold leading-tight text-white">CampusLink</span>
          <span className="block text-[9px] font-bold uppercase tracking-wider text-gold">Your campus. Your people.</span>
        </button>
        <div className="flex items-center gap-1 text-white">
          <NavLink to="/discover" aria-label="Search" className="rounded-full p-2 hover:bg-white/10"><Search size={19} /></NavLink>
          <NavLink to="/notifications" aria-label="Notifications" className="relative rounded-full p-2 hover:bg-white/10"><Bell size={19} /><span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-gold" /></NavLink>
          <NavLink to="/messages" aria-label="Messages" className="rounded-full p-2 hover:bg-white/10"><MessageCircle size={19} /></NavLink>
          {user && (
            <button type="button" onClick={handleLogout} aria-label="Log out" className="rounded-full p-2 hover:bg-white/10">
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}