import { Bell, ChevronDown, Menu } from 'lucide-react'
import type { DeanNotification, Page, StudentProfile } from '../data'
import { getInitials } from '../pages/Profile'

type Props = {
  page: Page
  onMenu: () => void
  profile: StudentProfile
  notifications: DeanNotification[]
  notificationsEnabled: boolean
  notificationOpen: boolean
  profileOpen: boolean
  onNotificationToggle: () => void
  onProfileToggle: () => void
  onMarkAllRead: () => void
  onNotificationClick: (notification: DeanNotification) => void
  onNotificationsNavigate: () => void
  onNavigate: (page: Page) => void
  onLogout: () => void
}

export default function Header(props: Props) {
  const unread = props.notificationsEnabled ? props.notifications.filter((item) => !item.read).length : 0
  const fullName = `${props.profile.firstName} ${props.profile.lastName}`
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" aria-label="Открыть меню" onClick={props.onMenu}><Menu size={22} /></button>
        <h1>{props.page}</h1>
      </div>
      <div className="topbar-actions">
        <div className="popover-wrap">
          <button className="icon-button notification-button" aria-label="Уведомления" onClick={props.onNotificationToggle} aria-expanded={props.notificationOpen}>
            <Bell size={21} />
            {unread > 0 && <span className="notification-dot">{unread}</span>}
          </button>
          {props.notificationOpen && (
            <div className="notification-panel">
              <div className="popover-header">
                <h3>Уведомления</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={props.onNotificationsNavigate}>Все уведомления</button>
                  <button onClick={props.onMarkAllRead}>Прочитать все</button>
                </div>
              </div>
              {!props.notificationsEnabled ? <p className="notifications-disabled">Уведомления деканата выключены в настройках аккаунта.</p> : <div className="notification-list">
                {props.notifications.map((item) => (
                  <button
                    key={item.id}
                    className={`notification-item ${item.read ? 'read' : ''}`}
                    onClick={() => props.onNotificationClick(item)}
                  >
                    <span className="notification-status" />
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                      <time>{item.date}</time>
                    </span>
                  </button>
                ))}
              </div>}
            </div>
          )}
        </div>
        <div className="popover-wrap">
          <button className="profile-button" onClick={props.onProfileToggle} aria-expanded={props.profileOpen}>
            <span className="avatar">{props.profile.photo ? <img src={props.profile.photo} alt="" /> : getInitials(props.profile)}</span>
            <span className="profile-copy">
              <strong>{fullName}</strong>
              <small>{props.profile.group} · {props.profile.course}</small>
            </span>
            <ChevronDown size={17} />
          </button>
          {props.profileOpen && (
            <div className="profile-menu">
              <button onClick={() => props.onNavigate('Профиль студента')}>Профиль студента</button>
              <button onClick={() => props.onNavigate('Настройки аккаунта')}>Настройки аккаунта</button>
              <button onClick={props.onLogout}>Выйти</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
