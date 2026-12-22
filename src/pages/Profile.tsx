import { Camera, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { StudentProfile } from '../data'

type Props = { profile: StudentProfile; onSave: (profile: StudentProfile) => void }

export const getInitials = (profile: StudentProfile) =>
  `${profile.firstName.trim().charAt(0)}${profile.lastName.trim().charAt(0)}`.toLocaleUpperCase('ru-RU')

export default function Profile({ profile, onSave }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState(profile)
  const [error, setError] = useState('')
  const update = (key: keyof StudentProfile, value: string) => setDraft((current) => ({ ...current, [key]: value }))

  const choosePhoto = (file?: File) => {
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Выберите изображение в формате JPG, PNG или WebP.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Размер фотографии не должен превышать 2 МБ.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((current) => ({ ...current, photo: reader.result as string }))
        setError('')
      }
    }
    reader.onerror = () => setError('Не удалось прочитать изображение. Попробуйте выбрать другой файл.')
    reader.readAsDataURL(file)
  }

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft.firstName.trim() || !draft.lastName.trim()) {
      setError('Имя и фамилия обязательны.')
      return
    }
    onSave(draft)
    setError('')
  }

  return (
    <form className="profile-layout" onSubmit={save}>
      <section className="card profile-card">
        <div className="card-header"><div><span className="eyebrow">Личные данные</span><h2>Профиль студента</h2></div></div>
        <div className="profile-photo-row">
          <span className="avatar profile-photo">{draft.photo ? <img src={draft.photo} alt="Фотография студента" /> : getInitials(draft)}</span>
          <div className="photo-actions">
            <strong>Фотография профиля</strong><small>JPG, PNG или WebP · до 2 МБ</small>
            <div className="photo-buttons">
              <button className="secondary-button" type="button" onClick={() => inputRef.current?.click()}><Camera size={16} /> Выбрать фото</button>
              {draft.photo && <button className="icon-button" type="button" aria-label="Удалить фотографию" onClick={() => update('photo', '')}><Trash2 size={17} /></button>}
              <input ref={inputRef} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => choosePhoto(event.target.files?.[0])} />
            </div>
          </div>
        </div>
        <div className="profile-fields">
          <label className="field">Имя<input value={draft.firstName} onChange={(event) => update('firstName', event.target.value)} /></label>
          <label className="field">Фамилия<input value={draft.lastName} onChange={(event) => update('lastName', event.target.value)} /></label>
          <label className="field">Отчество<input value={draft.middleName} onChange={(event) => update('middleName', event.target.value)} /></label>
          <label className="field">Электронная почта<input type="email" value={draft.email} onChange={(event) => update('email', event.target.value)} /></label>
          <label className="field">Учебная группа<input value={draft.group} onChange={(event) => update('group', event.target.value)} /></label>
          <label className="field">Телефон<input value={draft.phone} onChange={(event) => update('phone', event.target.value)} /></label>
        </div>
        <div className="profile-static-info"><span><small>Специальность</small>{draft.specialty}</span><span><small>Курс и форма обучения</small>{draft.course} · {draft.studyMode}</span></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button" type="submit">Сохранить профиль</button>
      </section>
    </form>
  )
}
