import { Eye, EyeOff, GraduationCap, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

type Props = { onLogin: (email: string, password: string) => boolean }

export default function Login({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Введите электронную почту и пароль.')
      return
    }
    if (!onLogin(email.trim(), password)) setError('Не удалось войти. Проверьте демонстрационные данные.')
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand"><span className="brand-mark"><GraduationCap size={24} /></span><strong>РАК</strong></div>
        <span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
        <h1>Добро пожаловать</h1>
        <p className="login-subtitle">Войдите, чтобы перейти к расписанию и учебной информации.</p>
        <form className="login-form" onSubmit={submit}>
          <label className="field">Электронная почта
            <span className="input-icon"><Mail size={18} /><input type="email" autoComplete="username" value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} placeholder="name@example.test" /></span>
          </label>
          <label className="field">Пароль
            <span className="input-icon"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="Введите пароль" />
              <button type="button" className="password-toggle" aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </span>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="primary-button login-submit">Войти</button>
        </form>
        <div className="demo-credentials"><strong>Демонстрационный вход</strong><span>Пример: student01@rak.demo</span><span>Пароль: QJGQeJUY</span><span>Всего аккаунтов: 28</span></div>
      </section>
      <div className="login-footnote">Демонстрационный прототип · данные хранятся только в этом браузере</div>
    </main>
  )
}
