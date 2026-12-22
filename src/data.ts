export type Page =
  | 'Главная'
  | 'Расписание'
  | 'Успеваемость'
  | 'Мои справки'
  | 'Уведомления'
  | 'Профиль студента'
  | 'Настройки аккаунта'

export type StudentProfile = {
  firstName: string
  lastName: string
  middleName: string
  group: string
  specialty: string
  course: string
  studyMode: string
  email: string
  phone: string
  photo: string
}

export type StudentSettings = {
  deanNotifications: boolean
  compactCards: boolean
}

export const initialProfile: StudentProfile = {
  firstName: 'Андрей',
  lastName: 'Морозов',
  middleName: 'Сергеевич',
  group: 'ИСиП-23-1',
  specialty: '09.02.07 · Информационные системы и программирование',
  course: '3 курс',
  studyMode: 'Очная форма обучения',
  email: 'student@example.test',
  phone: '+7 900 000-00-00',
  photo: '',
}

export const initialSettings: StudentSettings = {
  deanNotifications: true,
  compactCards: false,
}

export const subjects = [
  { id: 'web', name: 'Разработка веб-приложений', teacher: 'Алексей Николаевич Морозов' },
  { id: 'oop', name: 'Объектно-ориентированное программирование', teacher: 'Дмитрий Константинович Ершов' },
  { id: 'db', name: 'Базы данных', teacher: 'Ирина Сергеевна Волкова' },
  { id: 'design', name: 'Проектирование информационных систем', teacher: 'Наталья Романовна Кузнецова' },
  { id: 'networks', name: 'Компьютерные сети', teacher: 'Павел Викторович Орлов' },
  { id: 'os', name: 'Операционные системы', teacher: 'Наталья Романовна Кузнецова' },
  { id: 'testing', name: 'Тестирование программного обеспечения', teacher: 'Дмитрий Константинович Ершов' },
  { id: 'algorithms', name: 'Основы алгоритмизации и программирования', teacher: 'Павел Викторович Орлов' },
  { id: 'ui', name: 'Разработка интерфейсов пользователя', teacher: 'Алексей Николаевич Морозов' },
  { id: 'security', name: 'Информационная безопасность', teacher: 'Ирина Сергеевна Волкова' },
  { id: 'math', name: 'Математические методы', teacher: 'Елена Викторовна Орлова' },
  { id: 'english', name: 'Иностранный язык в профессиональной деятельности', teacher: 'Мария Андреевна Соколова' },
]

type ScheduleTemplateItem = {
  day: number
  time: string
  subjectId: string
  type: 'Лекция' | 'Практика' | 'Лабораторная'
  room: string
}

const weeklyTemplates: ScheduleTemplateItem[][] = [
  [
    { day: 0, time: '09:00', subjectId: 'db', type: 'Лекция', room: '402' },
    { day: 0, time: '10:45', subjectId: 'web', type: 'Лабораторная', room: '215' },
    { day: 1, time: '09:00', subjectId: 'algorithms', type: 'Практика', room: '310' },
    { day: 1, time: '10:45', subjectId: 'math', type: 'Лекция', room: '307' },
    { day: 2, time: '10:45', subjectId: 'web', type: 'Практика', room: '215' },
    { day: 3, time: '09:00', subjectId: 'db', type: 'Лабораторная', room: '402' },
    { day: 4, time: '09:00', subjectId: 'algorithms', type: 'Лабораторная', room: '310' },
    { day: 4, time: '10:45', subjectId: 'math', type: 'Практика', room: '307' },
  ],
  [
    { day: 0, time: '09:00', subjectId: 'os', type: 'Лекция', room: '405' },
    { day: 0, time: '10:45', subjectId: 'security', type: 'Практика', room: '310' },
    { day: 1, time: '10:45', subjectId: 'db', type: 'Лабораторная', room: '402' },
    { day: 2, time: '09:00', subjectId: 'web', type: 'Практика', room: '215' },
    { day: 3, time: '09:00', subjectId: 'english', type: 'Практика', room: '118' },
    { day: 4, time: '09:00', subjectId: 'os', type: 'Практика', room: '405' },
    { day: 4, time: '10:45', subjectId: 'security', type: 'Лабораторная', room: '310' },
  ],
  [
    { day: 0, time: '10:45', subjectId: 'design', type: 'Практика', room: '405' },
    { day: 1, time: '09:00', subjectId: 'networks', type: 'Лекция', room: '216' },
    { day: 1, time: '10:45', subjectId: 'testing', type: 'Лабораторная', room: '310' },
    { day: 2, time: '09:00', subjectId: 'oop', type: 'Лекция', room: '228' },
    { day: 2, time: '10:45', subjectId: 'design', type: 'Практика', room: '405' },
    { day: 3, time: '10:45', subjectId: 'testing', type: 'Практика', room: '215' },
    { day: 4, time: '09:00', subjectId: 'networks', type: 'Практика', room: '216' },
    { day: 4, time: '10:45', subjectId: 'ui', type: 'Лабораторная', room: '228' },
  ],
]

export type Lesson = {
  date: string
  time: string
  subjectId: string
  type: ScheduleTemplateItem['type']
  room: string
}

const dayKey = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const getMonday = (date: Date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  return monday
}

export const addDays = (date: Date, count: number) => {
  const next = new Date(date)
  next.setDate(next.getDate() + count)
  return next
}

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)

export const getScheduleForWeek = (date: Date): Lesson[] => {
  const monday = getMonday(date)
  const weekNumber = Math.floor(monday.getTime() / (7 * 24 * 60 * 60 * 1000))
  const template = weeklyTemplates[Math.abs(weekNumber) % weeklyTemplates.length]
  return template.map((item) => ({
    ...item,
    date: dayKey(addDays(monday, item.day)),
  }))
}

export const getLessonsForDate = (date: Date) =>
  getScheduleForWeek(date).filter((lesson) => lesson.date === dayKey(date))

export type GradeRecord = {
  id: string
  subjectId: string
  value: 3 | 4 | 5
  date: string
  workType: string
  comment?: string
}

const gradeSeeds: Array<[string, number, number, 3 | 4 | 5, string]> = [
  ['web', 11, 12, 5, 'Практическая работа'],
  ['web', 24, 11, 4, 'Лабораторная работа'],
  ['web', 8, 11, 5, 'Тест по HTML и CSS'],
  ['web', 17, 10, 5, 'Практическая работа'],
  ['oop', 20, 12, 4, 'Лабораторная работа'],
  ['oop', 5, 12, 5, 'Контрольная работа'],
  ['oop', 14, 11, 4, 'Практическая работа'],
  ['db', 18, 12, 4, 'Практическая работа'],
  ['db', 2, 12, 5, 'Лабораторная работа'],
  ['db', 12, 11, 4, 'Тест по SQL'],
  ['design', 19, 12, 5, 'Защита проекта'],
  ['design', 3, 12, 4, 'Практическая работа'],
  ['networks', 16, 11, 4, 'Лабораторная работа'],
  ['networks', 27, 10, 5, 'Тест по сетям'],
  ['os', 10, 12, 4, 'Практическая работа'],
  ['os', 25, 11, 5, 'Лабораторная работа'],
  ['testing', 21, 12, 5, 'Тестирование модуля'],
  ['testing', 6, 11, 4, 'Практическая работа'],
  ['algorithms', 15, 12, 4, 'Контрольная работа'],
  ['algorithms', 1, 12, 5, 'Практическая работа'],
  ['ui', 23, 11, 5, 'Макет интерфейса'],
  ['ui', 9, 11, 4, 'Лабораторная работа'],
  ['security', 13, 12, 4, 'Тест по безопасности'],
  ['security', 28, 11, 5, 'Практическая работа'],
  ['math', 7, 12, 4, 'Контрольная работа'],
  ['math', 22, 11, 3, 'Практическая работа'],
  ['english', 4, 12, 5, 'Устный ответ'],
  ['english', 18, 11, 4, 'Профессиональная лексика'],
]

export const gradeRecords: GradeRecord[] = gradeSeeds.map(([subjectId, day, month, value, workType], index) => ({
  id: `grade-${index + 1}`,
  subjectId,
  value,
  date: `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
  workType,
}))

export type CertificateStatus = 'Отправлена' | 'В обработке' | 'Готова'
export type CertificateRequest = {
  id: string
  name: string
  status: CertificateStatus
  requestedAt: string
  estimatedAt: string
  readyAt?: string
  language: string
  format: string
  purpose: string
}

export const initialCertificates: CertificateRequest[] = [
  { id: 'RAK-2048', name: 'Справка об обучении', status: 'Готова', requestedAt: '2026-12-10', estimatedAt: '2026-12-15', readyAt: '2026-12-14', language: 'Русский', format: 'Электронный документ', purpose: 'По месту требования' },
  { id: 'RAK-2041', name: 'Справка о периоде обучения', status: 'В обработке', requestedAt: '2026-12-18', estimatedAt: '2026-12-23', language: 'Русский', format: 'Электронный документ', purpose: 'Для личного пользования' },
]

export type DeanNotification = {
  id: number
  title: string
  text: string
  date: string
  read: boolean
  target: 'schedule' | 'announcement'
  targetDate?: string
}

export const notificationsSeed: DeanNotification[] = [
  { id: 1, title: 'Изменено расписание на четверг', text: 'Пара по иностранному языку перенесена. Проверьте расписание на выбранную неделю.', date: '23 дек, 08:30', read: false, target: 'schedule', targetDate: '2026-12-24' },
  { id: 2, title: 'Информация о зимней сессии', text: 'Опубликовано объявление деканата о подготовке к зимней сессии.', date: '22 дек, 16:10', read: false, target: 'announcement' },
  { id: 3, title: 'Изменена аудитория', text: 'Практика по разработке веб-приложений пройдёт в аудитории 215.', date: '21 дек, 12:45', read: true, target: 'schedule', targetDate: '2026-12-23' },
]

export const workingDaysAfter = (start: Date, workingDays: number) => {
  const date = new Date(start)
  let added = 0
  while (added < workingDays) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() !== 0 && date.getDay() !== 6) added += 1
  }
  return date
}
