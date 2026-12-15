import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <NavLink className="brand" to="/" aria-label="KabelRapi home">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span>KabelRapi<span className="brand-dot">.</span></span>
          </NavLink>
          <p>Jakarta-based cable management and desk-auditing studio for students, remote workers, and creative teams.</p>
        </div>
        <div>
          <h3>Workshop &amp; Hours</h3>
          <p>Jl. KH. Syahdan No. 18,<br />Palmerah, Jakarta Barat</p>
          <span className="mono">Mon–Sat, 09:00–20:00 WIB</span>
        </div>
        <div>
          <h3>Quick Links</h3>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services &amp; Packages</NavLink>
          <NavLink to="/transformations">Transformations</NavLink>
          <NavLink to="/booking">Book Desk Audit</NavLink>
        </div>
        <div>
          <h3>Direct Contact</h3>
          <span className="mono">+62 812-8890-4410</span>
          <a href="mailto:hello@kabelrapi.id">hello@kabelrapi.id</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 KabelRapi Co.</span>
          <span className="mono">PALMERAH • JAKARTA BARAT</span>
        </div>
      </div>
    </footer>
  )
}
