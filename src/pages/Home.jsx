export default function Home() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">Welcome to Our</span>
            <br />
            Responsive Web Application
          </h1>
          <p className="hero-description">
            A modern, fully responsive web application built with React, featuring
            beautiful UI/UX design that adapts seamlessly across all devices.
          </p>
          <div className="hero-features">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Perfect on desktop, tablet, and mobile</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3>Secure Authentication</h3>
              <p>Client-side validation and user management</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Dynamic Data</h3>
              <p>Real-time API integration and updates</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Todo Management</h3>
              <p>Organize your tasks efficiently</p>
            </div>
          </div>
        </div>
      </div>

      <div className="content-section">
        <div className="section-card">
          <h2>About This Project</h2>
          <p>
            This application demonstrates modern frontend development practices including
            responsive design, form validation, API integration, and state management.
            Each component is carefully crafted to provide an exceptional user experience.
          </p>
        </div>

        <div className="tech-stack">
          <h2>Technology Stack</h2>
          <div className="tech-items">
            <span className="tech-badge">React</span>
            <span className="tech-badge">React Router</span>
            <span className="tech-badge">Vite</span>
            <span className="tech-badge">CSS3</span>
            <span className="tech-badge">JavaScript</span>
            <span className="tech-badge">LocalStorage</span>
          </div>
        </div>
      </div>
    </div>
  )
}
