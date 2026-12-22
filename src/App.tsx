import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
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
import Notifications from './pages/Notifications'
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
  const navigate = useNavigate()
  const location = useLocation()
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem('rak-auth') === 'true')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState<DeanNotification[]>(() => readStored('rak-notifications', notificationsSeed))
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const accountId = localStorage.getItem('rak-current-account')
    const account = demoAccounts.find((item) => item.id === accountId)
    const savedProfile = readStored('rak-profile', initialProfile)
    if (!account) return savedProfile
    return {
      ...savedProfile,
      firstName: account.profile.firstName,
      lastName: account.profile.lastName,
      middleName: account.profile.middleName,
      group: account.profile.group,
      specialty: account.profile.specialty,
      course: account.profile.course,
      studyMode: account.profile.studyMode,
      email: account.profile.email,
      photo: savedProfile.photo,
    }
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

  const pageRoutes: Record<Page, string> = {
    'Главная': '/',
    'Расписание': '/schedule',
    'Успеваемость': '/grades',
    'Мои справки': '/certificates',
    'Уведомления': '/notifications',
    'Профиль студента': '/profile',
    'Настройки аккаунта': '/settings',
  }

  const navigatePage = (nextPage: Page) => {
    navigate(pageRoutes[nextPage])
    setNotificationOpen(false)
    setProfileOpen(false)
    setSidebarOpen(false)
    setAnnouncement(null)
  }

  const pageTitle: Page =
    location.pathname.startsWith('/schedule') ? 'Расписание' :
    location.pathname.startsWith('/grades') ? 'Успеваемость' :
    location.pathname.startsWith('/certificates') ? 'Мои справки' :
    location.pathname.startsWith('/profile') ? 'Профиль студента' :
    location.pathname.startsWith('/settings') ? 'Настройки аккаунта' :
    location.pathname.startsWith('/notifications') ? 'Уведомления' :
    'Главная'

  const login = (email: string, password: string) => {
    const account = demoAccounts.find((item) =>
      item.email.toLocaleLowerCase('ru-RU') === email.toLocaleLowerCase('ru-RU') &&
      item.password === password,
    )
    if (!account) return false
    const savedProfile = readStored<StudentProfile>('rak-profile', initialProfile)
    localStorage.setItem('rak-auth', 'true')
    localStorage.setItem('rak-current-account', account.id)
    setProfile({ ...account.profile, photo: savedProfile.photo })
    setAuthenticated(true)
    navigate(location.pathname === '/login' ? '/' : location.pathname || '/')
    return true
  }

  const logout = () => {
    localStorage.removeItem('rak-auth')
    localStorage.removeItem('rak-current-account')
    setAuthenticated(false)
    navigate('/')
    setNotificationOpen(false)
    setProfileOpen(false)
  }

  const openNotification = (item: DeanNotification) => {
    setNotifications((current) => current.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification))
    setNotificationOpen(false)
    if (item.target === 'schedule' && item.targetDate) {
      setSelectedDate(item.targetDate)
      navigate('/schedule')
    } else {
      setAnnouncement(item)
      navigate('/notifications')
    }
  }

  if (!authenticated) return <Login onLogin={login} />

  return (
    <div className={`app-shell ${settings.compactCards ? 'compact' : ''} ${sidebarCollapsed ? 'sidebar-is-collapsed' : ''}`}>
      <Sidebar page={pageTitle} open={sidebarOpen} collapsed={sidebarCollapsed} onClose={() => {
        if (window.innerWidth <= 900) setSidebarOpen(false)
        else setSidebarCollapsed(true)
      }} onNavigate={navigatePage} />
      <div className="main-shell">
        <Header
          page={pageTitle}
          onMenu={() => {
            if (window.innerWidth <= 900) setSidebarOpen(true)
            else setSidebarCollapsed(false)
          }}
          profile={profile}
          notifications={notifications}
          notificationsEnabled={settings.deanNotifications}
          notificationOpen={notificationOpen}
          profileOpen={profileOpen}
          onNotificationToggle={() => { setNotificationOpen((value) => !value); setProfileOpen(false) }}
          onProfileToggle={() => { setProfileOpen((value) => !value); setNotificationOpen(false) }}
          onMarkAllRead={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))}
          onNotificationClick={openNotification}
          onNotificationsNavigate={() => { setNotificationOpen(false); navigate('/notifications') }}
          onNavigate={navigatePage}
          onLogout={logout}
        />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard onNavigate={navigatePage} onDateSelect={(date) => { setSelectedDate(date); navigate('/schedule') }} />} />
            <Route path="/schedule" element={<Schedule selectedDate={selectedDate} onDateChange={setSelectedDate} />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/certificates/order" element={<Certificates />} />
            <Route path="/notifications" element={<Notifications notifications={notifications} enabled={settings.deanNotifications} onOpen={openNotification} onMarkAllRead={() => setNotifications((current) => current.map((item) => ({ ...item, read: true })))} />} />
            <Route path="/profile" element={<Profile profile={profile} onSave={setProfile} />} />
            <Route path="/settings" element={<Settings settings={settings} onChange={setSettings} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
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
