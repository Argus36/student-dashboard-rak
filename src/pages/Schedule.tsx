import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { useMemo, useState } from 'react'
import { addDays, formatDate, getMonday } from '../data'
import { mockApi } from '../services/mockApi'

type Props = { selectedDate: string; onDateChange: (date: string) => void }

const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
const toKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export default function Schedule({ selectedDate, onDateChange }: Props) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(() => new Date())
  const selected = new Date(`${selectedDate}T12:00:00`)
  const monday = getMonday(selected)
  const sunday = addDays(monday, 6)
  const lessons = mockApi.getWeekLessons(selected)
  const disciplines = mockApi.getDisciplineExamples()
  const teachers = mockApi.getTeacherExamples()
  const month = calendarMonth
  const calendarDays = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
    const offset = (first + 6) % 7
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)]
  }, [month.getFullYear(), month.getMonth()])

  const changeWeek = (delta: number) => onDateChange(toKey(addDays(selected, delta * 7)))
  const goToCurrentWeek = () => onDateChange(toKey(new Date()))

  return (
    <section className="card schedule-card">
      <div className="card-header schedule-card-header">
        <div><span className="eyebrow">{formatDate(monday)} — {formatDate(sunday)}</span><h2>Расписание на неделю</h2></div>
        <div className="schedule-toolbar">
          <button className="secondary-button" onClick={() => setCalendarOpen((value) => !value)} aria-expanded={calendarOpen}><CalendarDays size={17} /> Выбрать дату</button>
          <button className="secondary-button" onClick={goToCurrentWeek}>Текущая неделя</button>
        </div>
      </div>
      <div className="week-controls">
        <button className="icon-button" aria-label="Предыдущая неделя" onClick={() => changeWeek(-1)}><ChevronLeft size={18} /></button>
        <strong>{formatDate(monday)} — {formatDate(sunday)}</strong>
        <button className="icon-button" aria-label="Следующая неделя" onClick={() => changeWeek(1)}><ChevronRight size={18} /></button>
      </div>
      {calendarOpen && (
        <div className="schedule-calendar">
          <div className="schedule-calendar-head">
            <button className="icon-button" aria-label="Предыдущий месяц" onClick={() => setCalendarMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={17} /></button>
            <div className="schedule-calendar-title">{monthNames[month.getMonth()]} {month.getFullYear()}</div>
            <button className="icon-button" aria-label="Следующий месяц" onClick={() => setCalendarMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={17} /></button>
          </div>
          <div className="weekdays">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => <span key={day}>{day}</span>)}</div>
          <div className="calendar-grid">
            {calendarDays.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} />
              const date = new Date(month.getFullYear(), month.getMonth(), day)
              const key = toKey(date)
              const hasClass = mockApi.getWeekLessons(date).some((lesson) => lesson.date === key)
              return <button key={key} className={`calendar-day ${key === selectedDate ? 'selected' : ''} ${key === toKey(new Date()) ? 'today' : ''} ${hasClass ? 'has-event' : ''}`} onClick={() => onDateChange(key)}>{day}</button>
            })}
          </div>
        </div>
      )}
      <div className="schedule-grid">
        {Array.from({ length: 7 }, (_, index) => {
          const date = addDays(monday, index)
          const key = toKey(date)
          const dayLessons = lessons.filter((lesson) => lesson.date === key)
          return (
            <article className={`schedule-day ${key === selectedDate ? 'schedule-day-selected' : ''}`} key={key}>
              <button className="schedule-day-title" onClick={() => onDateChange(key)}>
                <span>{new Intl.DateTimeFormat('ru-RU', { weekday: 'long' }).format(date)}</span>
                <strong>{new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(date)}</strong>
              </button>
              {dayLessons.length ? dayLessons.map((lesson) => {
                const subject = disciplines.find((item) => item.id === lesson.disciplineId)
                const teacher = teachers.find((item) => item.id === subject?.teacherId)
                return (
                  <div className="schedule-item" key={lesson.id}>
                    <time>{lesson.startsAt}</time>
                    <div><strong>{subject?.title}</strong><span>{lesson.kind === 'lecture' ? 'Лекция' : lesson.kind === 'practice' ? 'Практика' : 'Лабораторная'} · {teacher?.fullName}</span></div>
                    <div className="schedule-room"><MapPin size={14} /> ауд. {lesson.room}</div>
                  </div>
                )
              }) : <p className="day-empty">Занятий нет</p>}
            </article>
          )
        })}
      </div>
    </section>
  )
}
