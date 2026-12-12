import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function Brand() {
  return (
    <NavLink className="brand" to="/" aria-label="KabelRapi home">
      <span className="brand-mark" aria-hidden="true"><span /></span>
      <span>KabelRapi<span className="brand-dot">.</span></span>
    </NavLink>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  function closeMenu() {
    setMenuOpen(false)
  }

  function goToBooking() {
    closeMenu()
    navigate('/booking')
  }

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="Main navigation">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? ' open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>
        <div className={`nav-menu${menuOpen ? ' open' : ''}`}>
          <div className="nav-links">
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
            <NavLink to="/transformations" onClick={closeMenu}>Transformations</NavLink>
            <NavLink to="/booking" onClick={closeMenu}>Book Audit</NavLink>
          </div>
          <div className="nav-actions">
            <span className="availability"><i />Slots Open: Jabodetabek</span>
            <button className="button button-primary" type="button" onClick={goToBooking}>Book Desk Audit</button>
          </div>
        </div>
      </nav>
    </header>
  )
}
