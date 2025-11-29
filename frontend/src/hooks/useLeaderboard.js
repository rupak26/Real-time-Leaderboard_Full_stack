import { useState, useEffect } from 'react'
import { api } from '../api/leaderboard'
import { useAuth } from '../context/AuthContext'

export const useLeaderboard = () => {
  const { token } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchLeaderboard = async (limit = 10) => {
    if (!token) return

    setLoading(true)
    setError('')

    try {
      const data  = await api.getLeaderboard(limit, token)
      if (data.data) {
        setLeaderboard(data.data)
      } else {
        setError('Failed to fetch leaderboard')
        setLeaderboard([])
      }
    } catch (err) {
      setError('Network error. Please try again.')
      console.error('Leaderboard fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchLeaderboard()
    }
  }, [token])

  return {
    leaderboard,
    loading,
    error,
    refetch: fetchLeaderboard
  }
}