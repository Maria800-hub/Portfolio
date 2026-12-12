import Button from '../components/Button'

export default function NotFound() {
  return (
    <main id="main" className="notfound">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="notfound__title">Page not found.</h1>
        <p className="notfound__text">The page you’re looking for doesn’t exist or has moved.</p>
        <Button to="/">Back to home</Button>
      </div>
    </main>
  )
}
