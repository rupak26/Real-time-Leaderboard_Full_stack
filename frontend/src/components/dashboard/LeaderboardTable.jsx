import { Trophy } from 'lucide-react'
import { getRankColor, getRankMedal, formatScore } from '../../utils/helpers'

const LeaderboardTable = ({ leaderboard, onRefresh, loading = false }) => {
  const datalist = Array.isArray(leaderboard) ? leaderboard : []
  const isEmpty = datalist.length === 0

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl font-bold text-white flex items-center gap-5">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Leaderboard
        </h2>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="ml-auto px-4 py-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium rounded-lg text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 border border-white/20"
        >
        {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {isEmpty ? (
          <div className="text-center py-8">
            <Trophy className="w-12 h-12 text-white/30 mx-auto mb-3" />
            <p className="text-white/50 text-lg">No scores yet</p>
            <p className="text-white/40 text-sm mt-1">Be the first to submit a score!</p>
          </div>
        ) : (
          // Loop through each player in datalist
          datalist.map((player) => (
            <div
              key={`${player.user_name}-${player.rank}`}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-200"
            >
              {/* Rank/Medal Column */}
              <div className={`text-2xl font-bold ${getRankColor(player.rank)} w-12 text-center`}>
                {getRankMedal(player.rank)}
              </div>
              
              {/* Player Info Column */}
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold truncate">{player.user_name}</p>
                <p className="text-white/50 text-sm">Rank #{player.rank}</p>
              </div>
              
              {/* Score Column */}
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{formatScore(player.score)}</p>
                <p className="text-white/50 text-sm">points</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Show total count */}
      {!isEmpty && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-white/60 text-sm text-center">
            Showing {datalist.length} player{datalist.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  )
}

export default LeaderboardTable