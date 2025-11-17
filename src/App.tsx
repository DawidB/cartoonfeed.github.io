import { useEffect, useState } from 'react'
import './App.css'

const MOVIES_LIMIT = 12
const API_URL = 'https://ghibliapi.vercel.app/films'

type GhibliFilm = {
  id: string
  title: string
  release_date: string
  running_time: string
  description: string
  image: string
  movie_banner: string
  rt_score: string
}

type MovieCard = {
  id: string
  title: string
  releaseYear: string
  runtime: string
  description: string
  poster: string | null
  ratingLabel: string
  score: number
}

function App() {
  const [movies, setMovies] = useState<MovieCard[]>([])
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchMovies = async () => {
      try {
        setStatus('loading')
        setError(null)

        const response = await fetch(API_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error('Nie udało się pobrać danych z API Studio Ghibli.')
        }

        const payload = (await response.json()) as GhibliFilm[]
        const normalized = payload
          .map(normalizeMovie)
          .sort((a, b) => b.score - a.score)
          .slice(0, MOVIES_LIMIT)

        if (normalized.length === 0) {
          throw new Error('API nie zwróciło filmów animowanych.')
        }

        setMovies(normalized)
        setStatus('success')
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return
        }

        console.error(err)
        setError('Ups! Nie możemy teraz pobrać filmów. Spróbuj ponownie później.')
        setStatus('error')
      }
    }

    fetchMovies()

    return () => controller.abort()
  }, [])

  const renderContent = () => {
    if (status === 'loading') {
      return <p className="info">Ładowanie top {MOVIES_LIMIT} filmów animowanych…</p>
    }

    if (status === 'error' && error) {
      return <p className="info info-error">{error}</p>
    }

    if (movies.length === 0) {
      return <p className="info">Brak danych do wyświetlenia.</p>
    }

    return (
      <div className="movies-grid" role="list" aria-label="Najpopularniejsze filmy animowane">
        {movies.map((movie) => (
          <article key={movie.id} className="movie-card" role="listitem">
            <div className="poster-wrapper">
              {movie.poster ? (
                <img src={movie.poster} alt={`Plakat filmu ${movie.title}`} loading="lazy" />
              ) : (
                <div className="poster-fallback">Brak plakatu</div>
              )}
              <span className="rating" aria-label={`Ocena popularności ${movie.ratingLabel}`}>
                {movie.ratingLabel}
              </span>
            </div>
            <div className="movie-body">
              <p className="meta">{movie.releaseYear} • {movie.runtime}</p>
              <h3>{movie.title}</h3>
              <p className="overview">{movie.description}</p>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <p className="eyebrow">Top {MOVIES_LIMIT} bajek</p>
        <h1>Najlepsze bajki Studia Ghibli</h1>
        <p>CartoonFeed prezentuje 12 najwyżej ocenianych produkcji według wskaźnika rt_score</p>
      </header>

      <main className="main">{renderContent()}</main>

      <footer className="footer">
        <p>&copy; 2025 CartoonFeed · Dane: Studio Ghibli API (freepublicapis.com)</p>
      </footer>
    </div>
  )
}

function normalizeMovie(film: GhibliFilm): MovieCard {
  const parsedScore = Number.parseInt(film.rt_score, 10)
  const safeScore = Number.isNaN(parsedScore) ? 0 : parsedScore

  return {
    id: film.id,
    title: film.title,
    releaseYear: film.release_date || '---',
    runtime: film.running_time ? `${film.running_time} min` : '---',
    description: truncate(film.description),
    poster: film.image || film.movie_banner || null,
    ratingLabel: safeScore ? `${safeScore}/100` : 'N/A',
    score: safeScore,
  }
}

function truncate(text: string, limit = 160) {
  if (!text) {
    return 'Opis w przygotowaniu.'
  }
  return text.length > limit ? `${text.slice(0, limit - 1)}…` : text
}

export default App
