import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Loading from '../components/Loading'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6
const MAX_PASSWORD_LENGTH = 20

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '', name: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateForm = () => {
    const newErrors = {}
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const { email, password, confirmPassword, name } = formData
    const emailLower = email.toLowerCase().trim()

    // Name validation (sign up only)
    if (isSignUp && !name.trim()) {
      newErrors.name = 'Name is required'
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    } else {
      const existingUser = users.find(u => u.email.toLowerCase() === emailLower)
      if (isSignUp && existingUser) {
        newErrors.email = 'Email already registered. Please use a different email or login.'
      } else if (!isSignUp && !existingUser) {
        newErrors.email = 'Email not registered. Please sign up first.'
      }
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
    } else if (password.length > MAX_PASSWORD_LENGTH) {
      newErrors.password = `Password must be less than ${MAX_PASSWORD_LENGTH} characters`
    } else if (!isSignUp) {
      const user = users.find(u => u.email.toLowerCase() === emailLower)
      if (user && user.password !== password) {
        newErrors.password = 'Incorrect password'
      }
    }

    // Confirm password validation (sign up only)
    if (isSignUp) {
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password'
      } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 800))

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const { email, password, name } = formData
    const emailLower = email.toLowerCase().trim()

    if (isSignUp) {
      // Double-check email doesn't exist
      const existingUser = users.find(u => u.email.toLowerCase() === emailLower)
      if (existingUser) {
        setErrors({ email: 'Email already registered. Please use a different email or login.' })
        setIsSubmitting(false)
        return
      }

      // Create new user
      const newUser = {
        email: emailLower,
        name: name.trim(),
        password,
        createdAt: new Date().toISOString()
      }
      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      // Create session
      localStorage.setItem('user', JSON.stringify({
        email: newUser.email,
        name: newUser.name,
        loginTime: new Date().toISOString()
      }))
    } else {
      // Login - find and validate user
      const user = users.find(u => u.email.toLowerCase() === emailLower)
      if (!user || user.password !== password) {
        setErrors({ 
          email: !user ? 'Email not registered. Please sign up first.' : '',
          password: user && user.password !== password ? 'Incorrect password' : ''
        })
        setIsSubmitting(false)
        return
      }

      // Create session
      localStorage.setItem('user', JSON.stringify({
        email: user.email,
        name: user.name || '',
        loginTime: new Date().toISOString()
      }))
    }

    setIsSubmitting(false)
    navigate('/dashboard')
  }

  const resetForm = () => {
    setFormData({ email: '', password: '', confirmPassword: '', name: '' })
    setErrors({})
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    resetForm()
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-icon">{isSignUp ? '✨' : '🔐'}</div>
          <h1>{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
          <p>{isSignUp ? 'Sign up to get started' : 'Sign in to continue to your account'}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => updateField('password', e.target.value)}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {isSignUp && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          )}

          <button 
            type="submit" 
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                {isSignUp ? 'Creating account...' : 'Signing in...'}
              </>
            ) : (
              isSignUp ? 'Sign Up' : 'Sign In'
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <span className="link-text" onClick={toggleMode}>
              {isSignUp ? 'Sign in' : 'Sign up'}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
