import { useState } from 'react'
import { User, Mail, Lock, AlertCircle, CheckCircle, Loader2 } from 'lucide-react'
import { api } from '../../api/leaderboard'
import './RegisterForm.css' 

const RegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [focusedField, setFocusedField] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const result = await api.register(formData)
      console.log(result)
      if (result.status === 201 || result.message?.includes('success')) {
        setSuccess('Registration successful! Please login.')
        setFormData({ username: '', email: '', password: '' })
        setTimeout(() => {
          onSuccess()
        }, 2000)
      } else {
        setError(result.message || 'Registration failed vai')
      }
    } catch (err) {
      console.log('Registration error:', err)
      setError(err.message || 'Network error. Please check if the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Error Alert */}
      {error && (
        <div className="animate-in alert-enter flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl backdrop-blur-sm">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-red-200 text-sm font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Success Alert */}
      {success && (
        <div className="animate-in alert-enter flex items-start gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl backdrop-blur-sm">
          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-green-200 text-sm font-medium">{success}</p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="space-y-5 form-container">
        {/* Username Field */}
        <div className="group">
          <label className="block text-white/90 text-sm font-semibold mb-2 ml-1">
            Username
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <User className={`w-5 h-5 input-icon transition-colors ${
                focusedField === 'username' ? 'focused text-blue-400' : 'text-white/40'
              }`} />
            </div>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onFocus={() => setFocusedField('username')}
              onBlur={() => setFocusedField('')}
              required
              className="register-input w-full pl-12 pr-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-200"
              placeholder="Choose a username"
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="group">
          <label className="block text-white/90 text-sm font-semibold mb-2 ml-1">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <Mail className={`w-5 h-5 input-icon transition-colors ${
                focusedField === 'email' ? 'focused text-blue-400' : 'text-white/40'
              }`} />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField('')}
              required
              className="register-input w-full pl-12 pr-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-200"
              placeholder="your@email.com"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="group">
          <label className="block text-white/90 text-sm font-semibold mb-2 ml-1">
            Password
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <Lock className={`w-5 h-5 input-icon transition-colors ${
                focusedField === 'password' ? 'focused text-blue-400' : 'text-white/40'
              }`} />
            </div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
              required
              className="register-input w-full pl-12 pr-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-200"
              placeholder="Create a strong password"
            />
          </div>
          <p className="password-hint text-white/40 text-xs mt-2 ml-1">
            Must be at least 6 characters long
          </p>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading || !formData.username || !formData.email || !formData.password}
          className={`submit-button scale-transition w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 ${
            (loading || !formData.username || !formData.email || !formData.password) 
              ? 'button-disabled' 
              : ''
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating your account...
            </>
          ) : (
            <>
              <User className="w-5 h-5" />
              Create Account
            </>
          )}
        </button>
      </div>

      {/* Additional Info */}
      <div className="text-center pt-2">
        <p className="text-white/50 text-sm">
          Already have an account?{' '}
          <button
            onClick={onSuccess}
            className="link-hover text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  )
}

export default RegisterForm