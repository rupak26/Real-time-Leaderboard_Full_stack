import { Trophy, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Trophy className="w-10 h-10 text-yellow-400" />
        <div>
          <h1 className="text-3xl font-bold text-white">Real-time Leaderboard</h1>
          <p className="text-blue-200">Welcome back, {user?.email || 'Player'}</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition-all"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </header>
  )
}

export default Header