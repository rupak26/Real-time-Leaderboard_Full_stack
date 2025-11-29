import { useState } from 'react'
import { Send } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../api/leaderboard'

const ScoreSubmission = ({ onSuccess }) => {
  const { token } = useAuth()
  const [formData, setFormData] = useState({ game_id: '', score: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const scoreData = {
        game_id: formData.game_id,
        score: parseInt(formData.score)
      }
      const  data  = await api.submitScore(scoreData, token)
      if (data.data) {
        setSuccess('Score submitted successfully!')
        setFormData({ game_id: '', score: '' })
        onSuccess && onSuccess()
      } else {
        setError(data.message || 'Failed to submit score')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // return (
  //   <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
  //     <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
  //       <Send className="w-6 h-6" />
  //       Submit Score
  //     </h2>

  //     {error && (
  //       <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
  //         {error}
  //       </div>
  //     )}

  //     {success && (
  //       <div className="mb-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-200 text-sm">
  //         {success}
  //       </div>
  //     )}

  //     <div className="space-y-4">
  //       <div>
  //         <label className="block text-white/80 text-sm font-medium mb-2">Game ID</label>
  //         <input
  //           type="text"
  //           name="game_id"
  //           value={formData.game_id}
  //           onChange={handleChange}
  //           required
  //           placeholder="e.g., cricket__12"
  //           className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
  //         />
  //       </div>
  //       <div>
  //         <label className="block text-white/80 text-sm font-medium mb-2">Score</label>
  //         <input
  //           type="number"
  //           name="score"
  //           value={formData.score}
  //           onChange={handleChange}
  //           required
  //           placeholder="Enter your score"
  //           className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
  //         />
  //       </div>
  //      <button
  //       onClick={handleSubmit}
  //       disabled={loading}
  //       className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all transform hover:scale-105 disabled:opacity-50"
  //       >
  //      {loading ? 'Submitting...' : 'Submit Score'}
  //     </button>
  //     </div>
  //   </div>
  // )
  return (
  <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
    {/* Compact Header */}
    <div className="text-center mb-6">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl mb-3">
        <Send className="w-5 h-5 text-white" />
      </div>
      <h2 className="text-xl font-bold text-white mb-1">Submit Score</h2>
      <p className="text-white/50 text-xs">Enter game details</p>
    </div>

    {/* Messages */}
    {error && (
      <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm">
        {error}
      </div>
    )}

    {success && (
      <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg text-green-200 text-sm">
        {success}
      </div>
    )}

    {/* Compact Form */}
    <div className="space-y-4">
      <div>
        <label className="block text-white/70 text-sm font-medium mb-2">Game ID</label>
        <input
          type="text"
          name="game_id"
          value={formData.game_id}
          onChange={handleChange}
          required
          placeholder="e.g., cricket__12"
          className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-green-500/50 text-sm"
        />
      </div>
      
      <div>
        <label className="block text-white/70 text-sm font-medium mb-2">Score</label>
        <input
          type="number"
          name="score"
          value={formData.score}
          onChange={handleChange}
          required
          placeholder="Enter your score"
          min="0"
          className="w-full px-3 py-2 bg-white/5 border border-white/15 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-green-500/50 text-sm"
        />
      </div>

      {/* Compact Button */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-black font-semibold rounded-lg transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 text-sm"
      >
        {loading ? 'Submitting...' : 'Submit Score'}
      </button>
    </div>
  </div>
)
}

export default ScoreSubmission