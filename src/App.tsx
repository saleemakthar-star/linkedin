import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { SiteFooter, SiteHeader } from './components/Chrome'
import { HomePage } from './pages/HomePage'
import { JobsPage } from './pages/JobsPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <a className="btn btn-gold sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <div id="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route
            path="*"
            element={
              <main className="wrap py-20">
                <h1 className="section-title">That page is not on this site.</h1>
                <p className="prose-copy mt-4">
                  <Link to="/">Return to the profile</Link>
                </p>
              </main>
            }
          />
        </Routes>
      </div>
      <SiteFooter />
    </BrowserRouter>
  )
}
