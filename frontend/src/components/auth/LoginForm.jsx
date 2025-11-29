import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../api/leaderboard'
import ScoreSubmission from '../dashboard/ScoreSubmission' 

const LoginForm = () => {
  const { login } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await api.login(formData)
      if (data.data) {
        login(data.data, { email: formData.email })
        setIsLoggedIn(true) 
      } else {
        setError(data.message || 'Login failed')
      }
    } catch (err) {
      setError('Network error. Please check if the backend is running.')
    } finally {
      setLoading(false)
    }
  }
  if (isLoggedIn) {
    return (
      <div>
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
          <h3 className="text-green-200 font-semibold">Login Successful!</h3>
          <p className="text-green-200 text-sm mt-1">
            You can now submit your score
          </p>
        </div>
        <ScoreSubmission />
        <button
          onClick={() => setIsLoggedIn(false)}
          className="mt-4 w-full py-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all"
        >
          Back to Login
        </button>
      </div>
    )
  }

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-black font-semibold rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <button
            onClick={() => {
              logout()
            }}
            className="mt-4 py-2 px-4 bg-red-500 hover:bg-red-600 text-black text-sm rounded-lg transition-all"
          >
            Logout
        </button>
      </div>
    </div>
  )
}

export default LoginForm