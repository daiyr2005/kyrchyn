import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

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

        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Каталог
          </NavLink>
        </nav>

        <nav className="navbar__link">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Новый
          </NavLink>
        </nav>

        <nav className="navbar__linke">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Свабодный
          </NavLink>
        </nav>

        <nav className="navbar__linkes">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Брон
          </NavLink>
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
