import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import BottomNav from './components/BottomNav.jsx'
import Home from './pages/Home.jsx'
import Connect from './pages/Connect.jsx'
import Post from './pages/Post.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Me from './pages/Me.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Discover from './pages/Discover.jsx'
import Communities from './pages/Communities.jsx'
import Profile from './pages/Profile.jsx'
import Messages from './pages/Messages.jsx'
import Feed from './pages/Feed.jsx'
import Notifications from './pages/Notifications.jsx'
import Events from './pages/Events.jsx'
import Resources from './pages/Resources.jsx'
import Employers from './pages/Employers.jsx'

export default function App() {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-white shadow-sm">
      <Navbar />
      <main className="px-4 pb-24 pt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/post" element={<Post />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/me" element={<Me />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/events" element={<Events />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/employers" element={<Employers />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}