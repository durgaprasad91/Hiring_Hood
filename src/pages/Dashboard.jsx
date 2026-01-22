import { useEffect, useState } from 'react'
import Loading from '../components/Loading'

export default function Dashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState(null)
  const [user, setUser] = useState(null)
  const [userCount, setUserCount] = useState(0)

  useEffect(() => {
    const pageTimer = setTimeout(() => setPageLoading(false), 600)

    // Get current user
    try {
      const userData = localStorage.getItem('user')
      setUser(userData ? JSON.parse(userData) : null)
    } catch {
      localStorage.removeItem('user')
      setUser(null)
    }

    // Update user count
    const updateUserCount = () => {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      setUserCount(users.length)
    }
    updateUserCount()

    // Listen for storage changes
    window.addEventListener('storage', updateUserCount)
    window.addEventListener('focus', updateUserCount)

    // Fetch posts
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(res => res.ok ? res.json() : Promise.reject(new Error('Failed to fetch')))
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))

    return () => {
      clearTimeout(pageTimer)
      window.removeEventListener('storage', updateUserCount)
      window.removeEventListener('focus', updateUserCount)
    }
  }, [])

  if (pageLoading) {
    return <Loading />
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          {user && (
            <p className="welcome-text">
              Welcome back, <span className="user-email">{user.email}</span>!
            </p>
          )}
        </div>
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{data.length}</h3>
              <p>Total Posts</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{userCount}</h3>
              <p>Registered Users</p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner-large"></div>
            <p>Loading posts...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h3>Error Loading Data</h3>
            <p>{error}</p>
            <button 
              className="retry-button"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="posts-container">
            <div className="posts-grid">
              {data.map((post) => (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                    <span className="post-id">#{post.id}</span>
                    <span className="post-badge">Post</span>
                  </div>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-body">{post.body}</p>
                  <div className="post-footer">
                    <button className="read-more-btn">Read More →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
