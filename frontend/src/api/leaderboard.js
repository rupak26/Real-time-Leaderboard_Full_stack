
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export const api = {
  // User Registration
  register: async (userData) => {
  const response = await fetch(`${API_BASE_URL}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  })

  const data = await response.json()
  
  // Check if response is not successful
  if (!response.ok) {
    throw new Error(data.message || `Registration failed: ${response.status}`)
  }

  return data
},

  // User Login
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    })
    const data = await response.json()
    // Check if response is not successful
    if (!response.ok) {
      throw new Error(data.message || `Login failed: ${response.status}`)
    }
    return data
  },

  // Submit Score
  submitScore: async (scoreData, token) => {
    const response = await fetch(`${API_BASE_URL}/submit-score`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(scoreData)
    })
    const data = await response.json()
    // Check if response is not successful
    if (!response.ok) {
      throw new Error(data.message || `Login failed: ${response.status}`)
    }
    return data
  },

  // Get Leaderboard
  getLeaderboard: async (limit = 10, token) => {
    const response = await fetch(`${API_BASE_URL}/leaderboard?limit=${limit}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || `Login failed: ${response.status}`)
    }
    return data
  },

  // Get User Ranking
  getUserRanking: async (userId, token) => {
    const response = await fetch(`${API_BASE_URL}/user-ranking/${userId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    const data = await response.json()
    return { ok: response.ok, data }
  }
}