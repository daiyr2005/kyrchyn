import { useAuth } from '../context/AuthContext'
import Loader from '../components/Loader'

const ROLE_LABELS: Record<string, string> = {
  admin: 'Администратор',
  seller: 'Продавец',
  buyer: 'Покупатель',
}

export default function ProfilePage() {
  const { user, isLoading } = useAuth()

  if (isLoading) return <Loader label="Загружаем профиль…" />
  if (!user) return <p className="empty-state">Не удалось загрузить профиль.</p>

  return (
    <div className="profile-page">
      <p className="eyebrow">Личный кабинет</p>
      <h1>
        {user.first_name} {user.last_name}
      </h1>

      <dl className="profile-page__specs">
        <div>
          <dt>Логин</dt>
          <dd>{user.username}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Телефон</dt>
          <dd>{user.phone_number || '—'}</dd>
        </div>
        <div>
          <dt>Роль</dt>
          <dd>{ROLE_LABELS[user.role] ?? user.role}</dd>
        </div>
      </dl>
    </div>
  )
}
