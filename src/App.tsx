import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>CartoonFeed</h1>
        <p>Baza najlepszych filmów animowanych</p>
      </header>
      
      <main className="main">
        <div className="movies-grid">
          {/* Tutaj będą karty filmów z TMDB API */}
          <p>Wkrótce: Galeria filmów animowanych</p>
        </div>
      </main>
      
      <footer className="footer">
        <p>&copy; 2025 CartoonFeed. Dane filmów z TMDB.</p>
      </footer>
    </div>
  )
}

export default App
