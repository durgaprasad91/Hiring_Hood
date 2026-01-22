export default function Loading({ fullPage = false }) {
  if (fullPage) {
    return (
      <div className="full-page-loader">
        <div className="loader-content">
          <div className="loader-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-loader">
      <div className="loader-spinner"></div>
      <p>Loading...</p>
    </div>
  )
}
