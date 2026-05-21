function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  )
}

export default SearchBar
