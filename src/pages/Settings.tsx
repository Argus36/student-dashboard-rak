import { useState } from 'react'
import type { StudentSettings } from '../data'

type Props = { settings: StudentSettings; onChange: (settings: StudentSettings) => void }

export default function Settings({ settings, onChange }: Props) {
  const [saved, setSaved] = useState(false)

  const update = (key: keyof StudentSettings, value: boolean) => {
    onChange({ ...settings, [key]: value })
    setSaved(false)
  }

  return (
    <div className="settings-layout">
      <section className="card settings-card">
        <span className="eyebrow">Вид и уведомления</span><h2>Настройки интерфейса</h2>
        <label className="toggle-row">
          <span><strong>Уведомления деканата</strong><small>Показывать новые сообщения и счётчик у колокольчика</small></span>
          <input type="checkbox" checked={settings.deanNotifications} onChange={(event) => update('deanNotifications', event.target.checked)} />
        </label>
        <label className="toggle-row">
          <span><strong>Компактные карточки</strong><small>Уменьшить внутренние отступы карточек во всём кабинете</small></span>
          <input type="checkbox" checked={settings.compactCards} onChange={(event) => update('compactCards', event.target.checked)} />
        </label>
        <button className="primary-button" onClick={() => { localStorage.setItem('rak-settings', JSON.stringify(settings)); setSaved(true) }}>Сохранить настройки</button>
        {saved && <p className="success-message" role="status">Настройки сохранены в этом браузере.</p>}
      </section>
      <section className="card settings-card">
        <span className="eyebrow">Безопасность</span><h2>Пароль</h2>
        <p className="settings-description">Демонстрационный вход не подключён к серверу. Смена пароля будет доступна после подключения серверной авторизации.</p>
        <label className="field">Текущий пароль<input type="password" disabled placeholder="Недоступно в демо-режиме" /></label>
        <label className="field">Новый пароль<input type="password" disabled placeholder="Недоступно в демо-режиме" /></label>
        <button className="secondary-button" disabled title="Требуется серверная авторизация">Изменить пароль</button>
      </section>
    </div>
  )
}
