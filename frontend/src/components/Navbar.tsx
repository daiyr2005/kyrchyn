import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { to: '/', label: 'Каталог' },
  { to: '/?condition=new', label: 'Новый' },
  { to: '/', label: 'Свободный' },
  { to: '/', label: 'Брон' },
]

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          <img src="/yurt-emblem.svg" alt="" className="navbar__brand-mark" aria-hidden="true" />
          Kochmon
        </NavLink>

        <button
          type="button"
          className="navbar__burger"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links${menuOpen ? ' is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end
              className={({ isActive }) => (isActive ? 'is-active' : '')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>


        <div className="navbar__actions">
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className="navbar__user">
                {user?.first_name || user?.username}
              </NavLink>
              <button className="btn btn--ghost" onClick={handleLogout}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn--ghost">
                Войти
              </NavLink>
              <NavLink to="/register" className="btn btn--primary">
                Регистрация
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
