import { Link } from 'react-router-dom'
import '../styles/App.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          CountryPeek
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/favourites">Favourites</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
