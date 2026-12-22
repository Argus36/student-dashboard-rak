import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { mockApi } from '../services/mockApi'

export default function Grades() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const gradeRecords = mockApi.getGradeExamples()
  const disciplines = mockApi.getDisciplineExamples()
  const teachers = mockApi.getTeacherExamples()
  const summaries = useMemo(() => disciplines.map((subject) => {
    const records = gradeRecords.filter((grade) => grade.disciplineId === subject.id)
    const average = records.length ? records.reduce((sum, grade) => sum + grade.value, 0) / records.length : 0
    return {
      ...subject,
      teacher: teachers.find((teacher) => teacher.id === subject.teacherId)?.fullName ?? 'Преподаватель не указан',
      records: records.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)),
      average,
    }
  }), [])
  const totalAverage = gradeRecords.reduce((sum, grade) => sum + grade.value, 0) / gradeRecords.length
  const active = summaries.find((subject) => subject.id === selectedSubject)

  if (active) {
    return (
      <section className="card grades-table-card">
        <div className="card-header">
          <div><button className="back-link" onClick={() => setSelectedSubject(null)}><ChevronLeft size={17} /> Все предметы</button><h2>{active.title}</h2></div>
          <div className="subject-average"><strong>{active.average.toFixed(2)}</strong><span>средний балл · {active.records.length} оценок</span></div>
        </div>
        <div className="grade-history">
          {active.records.length ? active.records.map((grade) => (
            <article className="grade-history-row" key={grade.id}>
              <span className={`grade grade-${grade.value}`}>{grade.value}</span>
              <div><strong>{grade.workType}</strong><small>{active.title}</small>{grade.comment && <p>{grade.comment}</p>}</div>
              <time>{new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${grade.receivedAt}T12:00:00`))}</time>
            </article>
          )) : <p className="dashboard-empty">Оценок по этому предмету пока нет.</p>}
        </div>
      </section>
    )
  }

  return (
    <div className="grades-layout">
      <section className="card grade-overview">
        <span className="eyebrow">Текущий семестр · демо-данные</span>
        <div className="large-score">{totalAverage.toFixed(2)}</div>
        <p>Средний балл по всем оценкам</p>
        <div className="grade-bars">
          {[5, 4, 3].map((score) => {
            const count = gradeRecords.filter((grade) => grade.value === score).length
            return <div key={score}><span>{score}</span><div className="bar"><i style={{ width: `${gradeRecords.length ? count / gradeRecords.length * 100 : 0}%` }} /></div><small>{count}</small></div>
          })}
        </div>
        <p className="grade-total">{gradeRecords.length} оценок в истории</p>
      </section>
      <section className="card grades-table-card">
        <div className="card-header"><div><span className="eyebrow">Нажмите на предмет</span><h2>Средний балл по дисциплинам</h2></div></div>
        <div className="subject-list">
          {summaries.map((subject) => (
            <button className="subject-row" key={subject.id} onClick={() => setSelectedSubject(subject.id)}>
              <span className="subject-dot" />
              <span className="subject-copy"><strong>{subject.title}</strong><small>{subject.teacher} · {subject.records.length} оценок</small></span>
              <span className={`subject-score ${subject.average ? `grade-${Math.round(subject.average)}` : 'no-grade'}`}>{subject.average ? subject.average.toFixed(2) : '—'}</span>
              <ChevronRight size={17} />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
