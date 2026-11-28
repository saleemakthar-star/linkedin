import { useState } from 'react'

export function Portrait() {
  const [failed, setFailed] = useState(false)
  const base = import.meta.env.BASE_URL
  return (
    <div className="portrait">
      {failed ? (
        <div className="monogram" role="img" aria-label="Monogram SA for Saleem Akhtar Mohammed">
          SA
        </div>
      ) : (
        <img src={`${base}portrait.jpg`} alt="Saleem Akhtar Mohammed" onError={() => setFailed(true)} />
      )}
    </div>
  )
}
