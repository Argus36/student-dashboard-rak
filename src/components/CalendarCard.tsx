import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Page } from '../data'
import { mockApi } from '../services/mockApi'

type Props = { onNavigate: (page: Page) => void; onDateSelect: (date: string) => void }
const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
const toKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export default function CalendarCard({ onNavigate, onDateSelect }: Props) {
  const [visible, setVisible] = useState(() => new Date())
  const [selected, setSelected] = useState(() => new Date())
  const year = visible.getFullYear()
  const month = visible.getMonth()
  const days = useMemo(() => {
    const first = new Date(year, month, 1).getDay()
    const mondayOffset = (first + 6) % 7
    const count = new Date(year, month + 1, 0).getDate()
    return [...Array(mondayOffset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  }, [year, month])

  const selectedLessons = mockApi.getWeekLessons(selected).filter((lesson) => lesson.date === toKey(selected))
  const changeMonth = (delta: number) => setVisible(new Date(year, month + delta, 1))
  const chooseDate = (day: number) => setSelected(new Date(year, month, day))
  const openWeek = () => {
    onDateSelect(toKey(selected))
    onNavigate('Расписание')
  }

  return (
    <section className="card calendar-card">
      <div className="card-header calendar-header">
        <h2>{monthNames[month]} {year}</h2>
        <div className="calendar-controls">
          <button className="icon-button" aria-label="Предыдущий месяц" onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button>
          <button className="icon-button" aria-label="Следующий месяц" onClick={() => changeMonth(1)}><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="weekdays">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-grid">
        {days.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />
          const date = new Date(year, month, day)
          const dateKey = toKey(date)
          const hasEvent = mockApi.getWeekLessons(date).some((lesson) => lesson.date === dateKey)
          return (
            <button key={dateKey} className={`calendar-day ${dateKey === toKey(selected) ? 'selected' : ''} ${dateKey === toKey(new Date()) ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`} onClick={() => chooseDate(day)} aria-label={`${day} ${monthNames[month]}`}>
              {day}
            </button>
          )
        })}
      </div>
      <div className="selected-events">
        <div className="event-date">События · {new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(selected)}</div>
        {selectedLessons.length ? selectedLessons.map((lesson) => {
          const subject = mockApi.getDisciplineExamples().find((item) => item.id === lesson.disciplineId)
          return <div className="mini-event" key={lesson.id}>{lesson.startsAt} · {subject?.title}</div>
        }) : <div className="empty-events">Занятий нет</div>}
        <button className="text-link calendar-open-week" onClick={openWeek}>Посмотреть неделю <ChevronRight size={15} /></button>
      </div>
    </section>
  )
}
