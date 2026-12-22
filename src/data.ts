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
  { id: 'law', name: 'Основы права', teacher: 'Елена Викторовна Орлова' },
  { id: 'civil-law', name: 'Гражданское право', teacher: 'Ирина Сергеевна Волкова' },
  { id: 'criminal-law', name: 'Уголовное право', teacher: 'Павел Викторович Орлов' },
  { id: 'court', name: 'Судопроизводство', teacher: 'Дмитрий Константинович Ершов' },
  { id: 'lawethics', name: 'Деловая этика юриста', teacher: 'Мария Андреевна Соколова' },
  { id: 'baking', name: 'Технология кондитерских изделий', teacher: 'Наталья Романовна Кузнецова' },
  { id: 'pastry', name: 'Практика кондитерского производства', teacher: 'Алексей Николаевич Морозов' },
  { id: 'sanitation', name: 'Санитария и гигиена на производстве', teacher: 'Ирина Сергеевна Волкова' },
  { id: 'organization', name: 'Организация производства', teacher: 'Павел Викторович Орлов' },
  { id: 'decor', name: 'Декорирование кондитерских изделий', teacher: 'Мария Андреевна Соколова' },
  { id: 'accounting', name: 'Бухгалтерский учёт', teacher: 'Елена Викторовна Орлова' },
  { id: 'taxes', name: 'Налоги и налогообложение', teacher: 'Ирина Сергеевна Волкова' },
  { id: 'finance', name: 'Финансы и кредит', teacher: 'Павел Викторович Орлов' },
  { id: 'audit', name: 'Аудит', teacher: 'Дмитрий Константинович Ершов' },
  { id: 'economics', name: 'Экономика организации', teacher: 'Наталья Романовна Кузнецова' },
]


export type Lesson = {
  date: string
  time: string
  subjectId: string
  type: 'Лекция' | 'Практика' | 'Лабораторная'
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

export const getScheduleForWeek = (date: Date, groupCode?: string): Lesson[] => {
  const monday = getMonday(date)
  const weekNumber = Math.floor(monday.getTime() / (7 * 24 * 60 * 60 * 1000))
  let resolvedGroupCode = groupCode
  if (!resolvedGroupCode && typeof localStorage !== 'undefined') {
    try {
      const savedProfile = JSON.parse(localStorage.getItem('rak-profile') ?? '{}') as { group?: string }
      resolvedGroupCode = savedProfile.group
    } catch {
      resolvedGroupCode = undefined
    }
  }
  const subjectPool =
    resolvedGroupCode?.startsWith('ЮР-') ? subjects.filter((subject) => ['law', 'civil-law', 'criminal-law', 'court', 'lawethics', 'english'].includes(subject.id)) :
    resolvedGroupCode?.startsWith('КОНД-') ? subjects.filter((subject) => ['baking', 'pastry', 'sanitation', 'organization', 'decor', 'english'].includes(subject.id)) :
    resolvedGroupCode?.startsWith('БУХ-') ? subjects.filter((subject) => ['accounting', 'taxes', 'finance', 'audit', 'economics', 'english'].includes(subject.id)) :
    subjects.filter((subject) => ['web', 'oop', 'db', 'design', 'networks', 'os', 'testing', 'algorithms', 'ui', 'security', 'math', 'english'].includes(subject.id))

  const loadPatterns = [
    [4, 3, 4, 3, 2, 1],
    [3, 5, 4, 2, 3, 2],
    [4, 2, 3, 5, 3, 0],
    [6, 4, 3, 2, 3, 0],
    [3, 4, 2, 3, 4, 1],
    [5, 3, 4, 3, 2, 1],
  ]
  const pattern = loadPatterns[Math.abs(weekNumber) % loadPatterns.length]
  const startOffset = Math.abs(weekNumber) % subjectPool.length
  const lessonTimes = ['09:00', '10:45', '12:30', '14:15', '16:00', '17:45']
  const result: Lesson[] = []

  pattern.forEach((lessonCount, day) => {
    for (let index = 0; index < lessonCount; index += 1) {
      const subject = subjectPool[(startOffset + day * 2 + index) % subjectPool.length]
      const roomBase = resolvedGroupCode?.startsWith('ЮР-') ? 200 :
        resolvedGroupCode?.startsWith('КОНД-') ? 100 :
        resolvedGroupCode?.startsWith('БУХ-') ? 300 : 400
      result.push({
        date: dayKey(addDays(monday, day)),
        time: lessonTimes[index],
        subjectId: subject.id,
        type: index % 3 === 0 ? 'Лекция' : index % 3 === 1 ? 'Практика' : 'Лабораторная',
        room: resolvedGroupCode?.startsWith('КОНД-')
          ? `Кухня ${(index % 4) + 1}`
          : String(roomBase + ((day + index) % 5)),
      })
    }
  })
  return result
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
