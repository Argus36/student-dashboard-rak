import { ArrowRight, Clock3, MapPin } from 'lucide-react'
import { useMemo, useState } from 'react'
import CalendarCard from '../components/CalendarCard'
import { formatDate, type CertificateRequest, type Page } from '../data'
import { mockApi } from '../services/mockApi'

type Props = { onNavigate: (page: Page) => void; onDateSelect: (date: string) => void }

const todayKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export default function Dashboard({ onNavigate, onDateSelect }: Props) {
  const today = new Date()
  const lessons = useMemo(() => mockApi.getWeekLessons(today).filter((lesson) => lesson.date >= todayKey(today)).slice(0, 3), [])
  const gradeRecords = mockApi.getGradeExamples()
  const disciplines = mockApi.getDisciplineExamples()
  const teachers = mockApi.getTeacherExamples()
  const [certificates] = useState<CertificateRequest[]>(() => {
    try {
      const saved = localStorage.getItem('rak-certificates')
      return saved ? JSON.parse(saved) as CertificateRequest[] : mockApi.getCertificateExamples()
    } catch {
      return mockApi.getCertificateExamples()
    }
  })
  const average = gradeRecords.length ? (gradeRecords.reduce((sum, item) => sum + item.value, 0) / gradeRecords.length).toFixed(2) : '—'
  const recentGrades = [...gradeRecords].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)).slice(0, 3)

  return (
    <div className="dashboard-layout">
      <div className="dashboard-main">
        <section className="card">
          <div className="card-header">
            <div><span className="eyebrow">Сегодня · {formatDate(today)}</span><h2>Ближайшие занятия</h2></div>
            <button className="text-link" onClick={() => onNavigate('Расписание')}>Всё расписание <ArrowRight size={16} /></button>
          </div>
          <div className="lessons-list">
            {lessons.length ? lessons.map((item) => {
              const subject = disciplines.find((entry) => entry.id === item.disciplineId)
              const teacher = teachers.find((entry) => entry.id === subject?.teacherId)
              return (
                <article className="lesson-row" key={item.id}>
                  <div className="lesson-time"><Clock3 size={16} /><strong>{item.startsAt}</strong></div>
                  <div className="lesson-info">
                    <div><h3>{subject?.title}</h3><span className="type-badge">{item.kind === 'lecture' ? 'Лекция' : item.kind === 'practice' ? 'Практика' : 'Лабораторная'}</span></div>
                    <p>{teacher?.fullName}</p>
                  </div>
                  <div className="lesson-room"><MapPin size={16} />ауд. {item.room}</div>
                </article>
              )
            }) : <p className="dashboard-empty">На сегодня занятий больше нет. Откройте расписание, чтобы посмотреть неделю.</p>}
          </div>
        </section>

        <div className="two-column-cards">
          <section className="card">
            <div className="card-header">
              <div><span className="eyebrow">Текущий семестр</span><h2>Успеваемость</h2></div>
              <button className="text-link" onClick={() => onNavigate('Успеваемость')}>Подробнее <ArrowRight size={16} /></button>
            </div>
            <div className="grade-summary">
              <div className="average-score"><strong>{average}</strong><span>Средний балл</span></div>
              <div className="grade-count"><strong>{gradeRecords.length}</strong><span>оценок в демо-данных</span></div>
            </div>
            <div className="recent-grades">
              {recentGrades.map((grade) => {
                const subject = disciplines.find((item) => item.id === grade.disciplineId)
                return <div className="grade-row" key={grade.id}><span>{subject?.title}</span><time>{grade.receivedAt.slice(8)}.{grade.receivedAt.slice(5, 7)}</time><strong className={`grade grade-${grade.value}`}>{grade.value}</strong></div>
              })}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div><span className="eyebrow">Документы</span><h2>Мои справки</h2></div>
              <button className="text-link" onClick={() => onNavigate('Мои справки')}>Все заявки <ArrowRight size={16} /></button>
            </div>
            <div className="certificate-list">
              {certificates.slice(0, 3).map((certificate) => (
                <button className="certificate-row" key={certificate.id} onClick={() => onNavigate('Мои справки')}>
                  <span className="certificate-icon">DOC</span>
                  <span><strong>{certificate.name}</strong><small>{certificate.id} · отправлена {certificate.requestedAt}</small></span>
                  <span className={`status status-${certificate.status.replace(' ', '-').toLowerCase()}`}>{certificate.status}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
      <CalendarCard onNavigate={onNavigate} onDateSelect={onDateSelect} />
    </div>
  )
}
