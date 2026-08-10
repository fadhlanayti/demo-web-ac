import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { WHATSAPP_NUMBER } from '../data/services'

export default function NavBar() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  
  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const isHome = location.pathname === '/'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar-app">
      <div className="container-app navbar-app-inner">
        <a href="#top" className="brand-mark">
          <div className="logo-placeholder">LOGO</div>
        </a>

        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }}></span>
          <span style={{ opacity: menuOpen ? 0 : 1 }}></span>
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }}></span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'is-open' : 'd-none d-md-flex'}`}>
          <Link to="/">Beranda</Link>
          {isHome ? <a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan</a> : <Link to="/#layanan">Layanan</Link>}
          <Link to="/tracking">Tracking</Link>
          {isHome ? <a href="#booking" onClick={() => setMenuOpen(false)}>Booking</a> : <Link to="/#booking">Booking</Link>}
          
          <a
            className="btn-amber btn-sm-nav d-md-none mt-2"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Kami
          </a>
        </nav>

        <div className="d-none d-md-flex align-items-center gap-3">
          {user ? (
            <span className="nav-user">
              Hi, <span className="nav-user-name">{user.name.split(' ')[0]}</span>
              <div className="nav-user-links">
                <Link to="/riwayat">Riwayat</Link>
                <button onClick={handleLogout} className="nav-logout-btn">Keluar</button>
              </div>
            </span>
          ) : (
            <Link to="/login" className="btn-outline-deep btn-sm-nav">Masuk</Link>
          )}
          
          <a
            className="btn-amber btn-sm-nav"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
