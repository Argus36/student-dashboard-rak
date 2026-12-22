import { useNavigate } from 'react-router-dom'
import type { DeanNotification } from '../data'

type Props = {
  notifications: DeanNotification[]
  enabled: boolean
  onOpen: (notification: DeanNotification) => void
  onMarkAllRead: () => void
}

export default function Notifications({ notifications, enabled, onOpen, onMarkAllRead }: Props) {
  const navigate = useNavigate()

  return (
    <section className="card">
      <div className="card-header">
        <div><span className="eyebrow">Сообщения деканата</span><h2>Уведомления</h2></div>
        <button className="text-link" onClick={onMarkAllRead} disabled={!enabled}>Прочитать все</button>
      </div>
      {!enabled ? (
        <p className="notifications-disabled">Уведомления деканата выключены в настройках аккаунта.</p>
      ) : (
        <div className="notification-list">
          {notifications.map((item) => (
            <button
              key={item.id}
              className={`notification-item ${item.read ? 'read' : ''}`}
              onClick={() => onOpen(item)}
            >
              <span className="notification-status" />
              <span><strong>{item.title}</strong><small>{item.text}</small><time>{item.date}</time></span>
            </button>
          ))}
        </div>
      )}
      <div className="modal-actions" style={{ padding: '0 20px 18px' }}>
        <button className="secondary-button" onClick={() => navigate('/')}>На главную</button>
      </div>
    </section>
  )
}
