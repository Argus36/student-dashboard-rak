import { useEffect, useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ChatWidget from './components/ChatWidget'
import Dashboard from './pages/Dashboard'
import Schedule from './pages/Schedule'
import Grades from './pages/Grades'
import Certificates from './pages/Certificates'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import Login from './pages/Login'
import { initialProfile, initialSettings, notificationsSeed, type DeanNotification, type Page, type StudentProfile, type StudentSettings } from './data'
import { demoAccounts } from './data/accounts'

const readStored = <T,>(key: string, fallback: T): T => {
  const saved = localStorage.getItem(key)
  if (!saved) return fallback
  try {
    return JSON.parse(saved) as T
  } catch {
    return fallback
  }
}

const todayKey = () => {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem('rak-auth') === 'true')
  const [page, setPage] = useState<Page>('Главная')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState<DeanNotification[]>(() => readStored('rak-notifications', notificationsSeed))
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const accountId = localStorage.getItem('rak-current-account')
    const account = demoAccounts.find((item) => item.id === accountId)
    return account?.profile ?? readStored('rak-profile', initialProfile)
  })
  const [settings, setSettings] = useState<StudentSettings>(() => readStored('rak-settings', initialSettings))
  const [selectedDate, setSelectedDate] = useState(todayKey)
  const [announcement, setAnnouncement] = useState<DeanNotification | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('compact-mode', settings.compactCards)
    localStorage.setItem('rak-settings', JSON.stringify(settings))
  }, [settings])
  useEffect(() => localStorage.setItem('rak-profile', JSON.stringify(profile)), [profile])
  useEffect(() => localStorage.setItem('rak-notifications', JSON.stringify(notifications)), [notifications])

  const navigate = (nextPage: Page) => {
    setPage(nextPage)
    setNotificationOpen(false)
    setProfileOpen(false)
    setSidebarOpen(false)
    setAnnouncement(null)
  }

  const login = (email: string, password: string) => {
    const account = demoAccounts.find((item) =>
      item.email.toLocaleLowerCase('ru-RU') === email.toLocaleLowerCase('ru-RU') &&
      item.password === password,
    )
    if (!account) return false
    localStorage.setItem('rak-auth', 'true')
    localStorage.setItem('rak-current-account', account.id)
    setProfile(account.profile)
    setAuthenticated(true)
    return true
  }

  const logout = () => {
    localStorage.removeItem('rak-auth')
    localStorage.removeItem('rak-current-account')
    setAuthenticated(false)
    setPage('Главная')
    setNotificationOpen(false)
    setProfileOpen(false)
  }

  const openNotification = (item: DeanNotification) => {
    setNotifications((current) => current.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification))
    setNotificationOpen(false)
    if (item.target === 'schedule' && item.targetDate) {
      setSelectedDate(item.targetDate)
      setPage('Расписание')
    } else {
      setAnnouncement(item)
    }
  }

  if (!authenticated) return <Login onLogin={login} />

  return (
    <div className={`app-shell ${settings.compactCards ? 'compact' : ''}`}>
      <Sidebar page={page} open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={navigate} />
      <div className="main-shell">
        <Header
          page={page}
          onMenu={() => setSidebarOpen(true)}
          profile={profile}
          notifications={notifications}
          notificationsEnabled={settings.deanNotifications}
          notificationOpen={notificationOpen}
          profileOpen={profileOpen}
          onNotificationToggle={() => { setNotificationOpen((value) => !value); setProfileOpen(false) }}
          onProfileToggle={() => { setProfileOpen((value) => !value); setNotificationOpen(false) }}
          onMarkAllRead={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))}
          onNotificationClick={openNotification}
          onNavigate={navigate}
          onLogout={logout}
        />
        <main className="page-content">
          {page === 'Главная' && <Dashboard onNavigate={navigate} onDateSelect={setSelectedDate} />}
          {page === 'Расписание' && <Schedule selectedDate={selectedDate} onDateChange={setSelectedDate} />}
          {page === 'Успеваемость' && <Grades />}
          {page === 'Мои справки' && <Certificates />}
          {page === 'Профиль студента' && <Profile profile={profile} onSave={setProfile} />}
          {page === 'Настройки аккаунта' && <Settings settings={settings} onChange={setSettings} />}
        </main>
      </div>
      <ChatWidget />
      {announcement && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAnnouncement(null) }}>
          <section className="modal-card announcement-card" aria-labelledby="announcement-title">
            <div className="modal-header"><div><span className="eyebrow">Объявление деканата · {announcement.date}</span><h2 id="announcement-title">{announcement.title}</h2></div><button className="icon-button" aria-label="Закрыть" onClick={() => setAnnouncement(null)}>×</button></div>
            <p>{announcement.text}</p>
            <p className="form-note">Демонстрационное сообщение. Уточняйте официальные сведения у деканата.</p>
            <div className="modal-actions"><button className="primary-button" onClick={() => setAnnouncement(null)}>Понятно</button></div>
          </section>
        </div>
      )}
    </div>
  )
}
