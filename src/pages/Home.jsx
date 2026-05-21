import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import '../styles/App.css'

function Home() {
  const [query, setQuery] = useState('')

  return (
    <div className="home-page">
      <section className="search-section">
        <h1>Explore Countries</h1>
        <SearchBar query={query} onQueryChange={setQuery} />
      </section>

      <section className="content-section">
        {query ? (
          <p>Searching for: <strong>{query}</strong></p>
        ) : (
          <p className="placeholder-text">Start searching to explore countries.</p>
        )}
      </section>
    </div>
  )
}

export default Home
