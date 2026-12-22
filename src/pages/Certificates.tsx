import { Check, Eye, Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { formatDate, workingDaysAfter, type CertificateRequest, type CertificateStatus } from '../data'
import { mockApi } from '../services/mockApi'

const storageKey = 'rak-certificates'
const asDateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const catalog = [
  'Справка об обучении',
  'Справка об успеваемости',
  'Справка о периоде обучения',
  'Справка-вызов для предоставления работодателю',
  'Справка на английском языке',
]
const readStoredCertificates = (): CertificateRequest[] => {
  const saved = localStorage.getItem(storageKey)
  if (!saved) return mockApi.getCertificateExamples()
  try {
    const parsed: unknown = JSON.parse(saved)
    if (Array.isArray(parsed)) return parsed as CertificateRequest[]
    return mockApi.getCertificateExamples()
  } catch {
    return mockApi.getCertificateExamples()
  }
}

export default function Certificates() {
  const location = useLocation()
  const navigate = useNavigate()
  const [certificates, setCertificates] = useState<CertificateRequest[]>(readStoredCertificates)
  const [modalOpen, setModalOpen] = useState(location.pathname === '/certificates/order')
  const [selected, setSelected] = useState<CertificateRequest | null>(null)
  const [name, setName] = useState(catalog[0])
  const [language, setLanguage] = useState('Русский')
  const [format, setFormat] = useState('Электронный документ')
  const [purpose, setPurpose] = useState('')
  const [error, setError] = useState('')

  useEffect(() => localStorage.setItem(storageKey, JSON.stringify(certificates)), [certificates])
  useEffect(() => {
    setModalOpen(location.pathname === '/certificates/order')
  }, [location.pathname])

  const createRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!purpose.trim()) {
      setError('Укажите место предоставления или назначение справки.')
      return
    }
    const now = new Date()
    const request: CertificateRequest = {
      id: `RAK-${Date.now().toString().slice(-6)}`,
      name,
      status: 'Отправлена',
      requestedAt: asDateKey(now),
      estimatedAt: asDateKey(workingDaysAfter(now, 3)),
      language,
      format,
      purpose: purpose.trim(),
    }
    setCertificates((current) => [request, ...current])
    navigate('/certificates')
    setPurpose('')
    setError('')
  }

  const changeStatus = (request: CertificateRequest, status: CertificateStatus) => {
    const updated = { ...request, status, readyAt: status === 'Готова' ? request.estimatedAt : undefined }
    setCertificates((current) => current.map((item) => item.id === request.id ? updated : item))
    setSelected(updated)
  }

  return (
    <section className="card certificates-card">
      <div className="card-header">
        <div><span className="eyebrow">Демонстрационные заявки · срок изготовления ориентировочный</span><h2>Мои справки</h2></div>
        <button className="primary-button" onClick={() => navigate('/certificates/order')}><Plus size={17} /> Заказать справку</button>
      </div>
      <div className="certificates-table">
        {certificates.length ? certificates.map((certificate) => (
          <div className="certificates-row" key={certificate.id}>
            <span className="certificate-icon"><Check size={17} /></span>
            <div className="certificate-name"><strong>{certificate.name}</strong><small>Заявка {certificate.id} · отправлена {formatDate(new Date(`${certificate.requestedAt}T12:00:00`))}</small></div>
            <span className={`status status-${certificate.status.replace(' ', '-').toLowerCase()}`}>{certificate.status}</span>
            <div className="certificate-date"><small>{certificate.readyAt ? 'Готова' : 'Ожидаемая дата'}</small><time>{formatDate(new Date(`${(certificate.readyAt ?? certificate.estimatedAt)}T12:00:00`))}</time></div>
            <button className="icon-button" aria-label="Просмотреть заявку" onClick={() => setSelected(certificate)}><Eye size={18} /></button>
          </div>
        )) : <p className="dashboard-empty">Заявок пока нет. Нажмите «Заказать справку», чтобы создать первую.</p>}
      </div>

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) navigate('/certificates') }}>
          <form className="modal-card" onSubmit={createRequest} aria-labelledby="request-title">
            <div className="modal-header"><div><span className="eyebrow">Новая заявка</span><h2 id="request-title">Заказать справку</h2></div><button type="button" className="icon-button" aria-label="Закрыть" onClick={() => navigate('/certificates')}><X size={18} /></button></div>
            <label className="field">Тип справки<select value={name} onChange={(event) => setName(event.target.value)}>{catalog.map((item) => <option key={item}>{item}</option>)}</select></label>
            <div className="form-two-cols">
              <label className="field">Язык<select value={language} onChange={(event) => setLanguage(event.target.value)}><option>Русский</option><option>Английский</option></select></label>
              <label className="field">Формат получения<select value={format} onChange={(event) => setFormat(event.target.value)}><option>Электронный документ</option><option>Бумажный документ</option></select></label>
            </div>
            <label className="field">Место предоставления или назначение<input value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Например, по месту требования" /></label>
            <p className="form-note">В демонстрации срок изготовления — около 3 рабочих дней. Это не официальный срок РАК.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => navigate('/certificates')}>Отмена</button><button type="submit" className="primary-button">Подтвердить заявку</button></div>
          </form>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}>
          <section className="modal-card" aria-labelledby="details-title">
            <div className="modal-header"><div><span className="eyebrow">Заявка {selected.id}</span><h2 id="details-title">{selected.name}</h2></div><button className="icon-button" aria-label="Закрыть" onClick={() => setSelected(null)}><X size={18} /></button></div>
            <dl className="request-details">
              <div><dt>Статус</dt><dd>{selected.status}</dd></div>
              <div><dt>Заявка отправлена</dt><dd>{formatDate(new Date(`${selected.requestedAt}T12:00:00`))}</dd></div>
              <div><dt>{selected.readyAt ? 'Фактическая дата готовности' : 'Ориентировочная готовность'}</dt><dd>{formatDate(new Date(`${selected.readyAt ?? selected.estimatedAt}T12:00:00`))}</dd></div>
              <div><dt>Язык и формат</dt><dd>{selected.language} · {selected.format}</dd></div>
              <div><dt>Назначение</dt><dd>{selected.purpose || 'Не указано'}</dd></div>
            </dl>
            <div className="modal-actions">
              {selected.status === 'Отправлена' && <button className="secondary-button" onClick={() => changeStatus(selected, 'В обработке')}>Перевести в обработку</button>}
              {selected.status === 'В обработке' && <button className="primary-button" onClick={() => changeStatus(selected, 'Готова')}>Отметить готовой · демо</button>}
              <button className="secondary-button" onClick={() => setSelected(null)}>Закрыть</button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
