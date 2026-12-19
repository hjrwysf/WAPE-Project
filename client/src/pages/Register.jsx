import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import './Register.css'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()
    setMessage('')
    setIsSuccess(false)

    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setSubmitting(true)

    try {
      await register(name, email, password)
      setIsSuccess(true)
      setMessage('Account created! Redirecting to login...')
      setTimeout(() => navigate('/login'), 1500)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-box">

        <div className="register-header">
          <h1>Create Account</h1>
          <p>Create an account to start exploring movies.</p>
        </div>

        <form className="register-form" onSubmit={handleRegister}>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input
              id="confirm-password"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </div>

          {message && (
            <p className={isSuccess ? 'form-message success' : 'form-message'}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={submitting}
          >
            {submitting ? 'Creating account...' : 'Register'}
          </button>

        </form>

        <div className="register-footer">
          <p>
            Already have an account?
            <Link to="/login" className="login-link">
              Login here
            </Link>
          </p>

          <Link to="/" className="back-button">
            Back to Movies
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Register