export const getRankColor = (rank) => {
  if (rank === 1) return 'text-yellow-400'
  if (rank === 2) return 'text-gray-400'
  if (rank === 3) return 'text-orange-400'
  return 'text-blue-400'
}

export const getRankMedal = (rank) => {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return rank
}

export const formatScore = (score) => {
  return new Intl.NumberFormat('en-US').format(score)
}