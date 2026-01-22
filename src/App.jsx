import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Todo from './pages/Todo'

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    // Clean up invalid users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const validUsers = users.filter(u => u.password && u.email && u.password.length >= 6)
    
    if (validUsers.length !== users.length) {
      localStorage.setItem('users', JSON.stringify(validUsers))
    }

    // Check and set current user
    const checkUser = () => {
      try {
        const userData = localStorage.getItem('user')
        if (userData) {
          const parsedUser = JSON.parse(userData)
          const userExists = validUsers.find(u => u.email === parsedUser.email)
          if (userExists) {
            setUser(parsedUser)
          } else {
            localStorage.removeItem('user')
            setUser(null)
          }
        } else {
          setUser(null)
        }
      } catch {
        localStorage.removeItem('user')
        setUser(null)
      }
    }
    
    checkUser()
    window.addEventListener('storage', checkUser)
    
    return () => window.removeEventListener('storage', checkUser)
  }, [location])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setIsMenuOpen(false)
    navigate('/login')
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <>
      <nav className="nav">
        <div className="nav-brand">
          <span className="brand-icon">🚀</span>
          <span className="brand-text">Frontend Assignment</span>
        </div>
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span className={isMenuOpen ? 'active' : ''}></span>
          <span className={isMenuOpen ? 'active' : ''}></span>
          <span className={isMenuOpen ? 'active' : ''}></span>
        </button>
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          {!user ? (
            <Link 
              to="/login" 
              className={location.pathname === '/login' ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
          ) : (
            <>
              <Link 
                to="/dashboard" 
                className={location.pathname === '/dashboard' ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link 
                to="/todo" 
                className={location.pathname === '/todo' ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
              >
                Todo
              </Link>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </>
  )
}
