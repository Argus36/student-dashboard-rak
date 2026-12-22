import { BarChart3, CalendarDays, FileText, GraduationCap, LayoutDashboard, Settings, UserRound, X } from 'lucide-react'
import type { Page } from '../data'

type Props = {
  page: Page
  open: boolean
  collapsed: boolean
  onClose: () => void
  onNavigate: (page: Page) => void
}

const items: Array<{ label: Page; icon: typeof LayoutDashboard }> = [
  { label: 'Главная', icon: LayoutDashboard },
  { label: 'Расписание', icon: CalendarDays },
  { label: 'Успеваемость', icon: BarChart3 },
  { label: 'Мои справки', icon: FileText },
]

export default function Sidebar({ page, open, collapsed, onClose, onNavigate }: Props) {
  const accountItems: Array<{ label: Page; icon: typeof LayoutDashboard }> = [
    { label: 'Профиль студента', icon: UserRound },
    { label: 'Настройки аккаунта', icon: Settings },
  ]

  const renderItem = ({ label, icon: Icon }: { label: Page; icon: typeof LayoutDashboard }) => (
    <button
      key={label}
      className={`nav-item ${page === label ? 'active' : ''}`}
      onClick={() => { onNavigate(label); onClose() }}
    >
      <Icon size={20} strokeWidth={1.9} />
      <span>{label}</span>
    </button>
  )

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Закрыть меню" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''} ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={23} /></div>
          <span>РАК</span>
          <button type="button" className="icon-button sidebar-close" aria-label="Закрыть боковое меню" onClick={(event) => { event.stopPropagation(); onClose() }}><X size={20} /></button>
        </div>
        <nav className="nav-list" aria-label="Основная навигация">
          {items.map(renderItem)}
        </nav>
        <div className="sidebar-footer">
          <span className="sidebar-section-label">АККАУНТ</span>
          {accountItems.map(renderItem)}
        </div>
      </aside>
    </>
  )
}
