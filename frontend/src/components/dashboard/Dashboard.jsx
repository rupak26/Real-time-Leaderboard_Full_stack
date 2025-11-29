import { useState, useEffect } from 'react'
import Header from '../layout/Header'
import StatsCard from './StatsCard'
import ScoreSubmission from './ScoreSubmission'
import LeaderboardTable from './LeaderboardTable'
import { useLeaderboard } from '../../hooks/useLeaderboard'
import { useAuth } from '../../context/AuthContext'
import { Users, Medal, TrendingUp } from 'lucide-react'

const Dashboard = () => {
  const { leaderboard, refetch } = useLeaderboard()
  const { user } = useAuth()
  const [userRank, setUserRank] = useState(null)
  const [userScore, setUserScore] = useState(0)

  // Extract datalist from leaderboard response
  const datalist = leaderboard.datalist || []
  
  // Find current user's data from datalist
  useEffect(() => {
    if (user && datalist.length > 0) {
      const userEntry = datalist.find(player => 
        player.rank === user.rank || player.user_name === user.name
      )
      
      if (userEntry) {
        setUserRank(userEntry.rank)
        setUserScore(userEntry.score)
      } else {
        setUserRank(null)
        setUserScore(0)
      }
    }
  }, [datalist, user])

  const handleScoreSubmitted = () => {
    refetch()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto">
        <Header />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            icon={<Users className="w-8 h-8 text-blue-400" />}
            label="Total Players"
            value={datalist.length}
          />
        </div>

        <div>
          <LeaderboardTable 
            leaderboard={datalist} 
            onRefresh={refetch}
          />
          <div className="mt-20"> 
            <ScoreSubmission onSuccess={handleScoreSubmitted} />
          </div>
       </div>

      </div>
    </div>
  )
}

export default Dashboard