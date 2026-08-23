import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <Link to="/" className="btn btn--primary">
        Вернуться в каталог
      </Link>
    </div>
  )
}
