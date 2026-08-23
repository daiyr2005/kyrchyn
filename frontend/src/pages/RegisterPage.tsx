import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import type { Role } from '../types'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    role: 'buyer' as Role,
  })
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)
    try {
      await register(form)
      // Log the person in right away so the navbar switches to the
      // authenticated state (profile / выйти) without a second manual step.
      await login({ username: form.username, password: form.password })
      navigate('/')
    } catch {
      setError('Не удалось зарегистрироваться. Проверьте введённые данные.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Kochmon</p>
        <h1>Регистрация</h1>

        <label className="field">
          <span>Логин</span>
          <input value={form.username} onChange={(e) => update('username', e.target.value)} required />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Пароль</span>
          <input
            type="password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            required
            minLength={8}
          />
        </label>

        <div className="field__row">
          <label className="field">
            <span>Имя</span>
            <input value={form.first_name} onChange={(e) => update('first_name', e.target.value)} />
          </label>
          <label className="field">
            <span>Фамилия</span>
            <input value={form.last_name} onChange={(e) => update('last_name', e.target.value)} />
          </label>
        </div>

        <label className="field">
          <span>Телефон</span>
          <input
            type="tel"
            placeholder="+996 XXX XXX XXX"
            value={form.phone_number}
            onChange={(e) => update('phone_number', e.target.value)}
          />
        </label>

        <label className="field">
          <span>Роль</span>
          <select value={form.role} onChange={(e) => update('role', e.target.value as Role)}>
            <option value="buyer">Покупатель</option>
            <option value="seller">Продавец</option>
          </select>
        </label>

        {error && <p className="error-banner">{error}</p>}

        <button className="btn btn--primary btn--full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Создаём аккаунт…' : 'Зарегистрироваться'}
        </button>

        <p className="auth-form__switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </div>
  )
}
