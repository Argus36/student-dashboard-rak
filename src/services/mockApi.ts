import type {
  ApiResponse,
  AttendanceResource,
  DisciplineResource,
  GradeResource,
  GroupResource,
  ScheduleResource,
  StudentApi,
  StudentResource,
  TeacherResource,
} from '../api/contracts'
import {
  addDays,
  getScheduleForWeek,
  gradeRecords,
  initialCertificates,
  initialProfile,
  notificationsSeed,
  subjects,
} from '../data'
import { demoAccounts } from '../data/accounts'

const source = { apiVersion: 'v1' as const, source: 'mock' as const }
const studentId = 'student-demo-1'
const groupId = 'group-isip-23-1'

const teachers: TeacherResource[] = [
  { id: 'teacher-morozov', fullName: 'Алексей Николаевич Морозов' },
  { id: 'teacher-ershov', fullName: 'Дмитрий Константинович Ершов' },
  { id: 'teacher-volkova', fullName: 'Ирина Сергеевна Волкова' },
  { id: 'teacher-kuznetsova', fullName: 'Наталья Романовна Кузнецова' },
  { id: 'teacher-orlov', fullName: 'Павел Викторович Орлов' },
  { id: 'teacher-orlova', fullName: 'Елена Викторовна Орлова' },
  { id: 'teacher-sokolova', fullName: 'Мария Андреевна Соколова' },
]

const teacherIdByName = new Map(teachers.map((teacher) => [teacher.fullName, teacher.id]))
const disciplines: DisciplineResource[] = subjects.map((subject) => ({
  id: subject.id,
  title: subject.name,
  teacherId: teacherIdByName.get(subject.teacher) ?? 'teacher-unassigned',
}))

const groups: GroupResource[] = [{
  id: groupId,
  code: initialProfile.group,
  specialtyCode: '09.02.07',
  specialtyName: 'Информационные системы и программирование',
  course: 3,
  studyMode: 'full-time',
}]

const student: StudentResource = {
  id: studentId,
  firstName: initialProfile.firstName,
  lastName: initialProfile.lastName,
  middleName: initialProfile.middleName,
  groupId,
  email: initialProfile.email,
}

const asResponse = <T,>(data: T): ApiResponse<T> => ({ data, meta: source })

type MockApi = StudentApi & {
  source: 'mock'
  getStudentExample: () => StudentResource
  getGroupExamples: () => GroupResource[]
  getDisciplineExamples: () => DisciplineResource[]
  getTeacherExamples: () => TeacherResource[]
  getWeekLessons: (date: Date) => ScheduleResource[]
  getGradeExamples: () => GradeResource[]
  getAttendanceExamples: () => AttendanceResource[]
  getCertificateExamples: () => typeof initialCertificates
  getNotificationExamples: () => typeof notificationsSeed
}

const getCurrentGroupCode = () => {
  const accountId = typeof localStorage === 'undefined' ? null : localStorage.getItem('rak-current-account')
  return demoAccounts.find((account) => account.id === accountId)?.profile.group
}

const mapLesson = (date: Date): ScheduleResource[] => getScheduleForWeek(date, getCurrentGroupCode()).map((lesson) => {
  const discipline = disciplines.find((item) => item.id === lesson.subjectId)
  const [hours, minutes] = lesson.time.split(':').map(Number)
  const end = new Date(2000, 0, 1, hours, minutes + 90)
  return {
    id: `lesson-${lesson.date}-${lesson.time.replace(':', '')}-${lesson.subjectId}`,
    groupId,
    disciplineId: lesson.subjectId,
    teacherId: discipline?.teacherId ?? 'teacher-unassigned',
    date: lesson.date,
    startsAt: lesson.time,
    endsAt: `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`,
    room: lesson.room,
    kind: lesson.type === 'Лекция' ? 'lecture' : lesson.type === 'Практика' ? 'practice' : 'laboratory',
  }
})

const attendance: AttendanceResource[] = [
  { id: 'attendance-demo-1', studentId, scheduleId: 'lesson-2026-12-23-0900-oop', date: '2026-12-23', status: 'present' },
  { id: 'attendance-demo-2', studentId, scheduleId: 'lesson-2026-12-22-1045-web', date: '2026-12-22', status: 'excused' },
]

const grades: GradeResource[] = gradeRecords.map((grade) => {
  const discipline = disciplines.find((item) => item.id === grade.subjectId)
  return {
    id: grade.id,
    studentId,
    disciplineId: grade.subjectId,
    teacherId: discipline?.teacherId ?? 'teacher-unassigned',
    value: grade.value,
    receivedAt: grade.date,
    workType: grade.workType,
    ...(grade.comment ? { comment: grade.comment } : {}),
  }
})

export const mockApi = {
  source: 'mock' as const,
  getStudentExample: () => student,
  getGroupExamples: () => groups,
  getDisciplineExamples: () => disciplines,
  getTeacherExamples: () => teachers,
  getWeekLessons: (date: Date) => mapLesson(date),
  getGradeExamples: () => grades,
  getAttendanceExamples: () => attendance,
  getCertificateExamples: () => initialCertificates,
  getNotificationExamples: () => notificationsSeed,
  getStudent: async (id: string) => {
    if (id !== student.id) throw new Error(`Student "${id}" was not found in the mock API`)
    return asResponse(student)
  },
  getGroups: async () => asResponse(groups),
  getDisciplines: async () => asResponse(disciplines),
  getTeachers: async () => asResponse(teachers),
  getSchedule: async (requestedGroupId: string, from: string, to: string) => {
    if (!groups.some((group) => group.id === requestedGroupId)) {
      throw new Error(`Group "${requestedGroupId}" was not found in the mock API`)
    }
    if (from > to) throw new Error('The schedule start date must not be after the end date')

    const lessons: ScheduleResource[] = []
    const end = new Date(`${to}T12:00:00`)
    for (let date = new Date(`${from}T12:00:00`); date <= end; date = addDays(date, 7)) {
      lessons.push(...mapLesson(date).filter((item) => item.date >= from && item.date <= to))
    }
    return asResponse([...new Map(lessons.map((lesson) => [lesson.id, lesson])).values()])
  },
  getAttendance: async (id: string) => asResponse(attendance.filter((item) => item.studentId === id)),
  getGrades: async (id: string) => asResponse(grades.filter((item) => item.studentId === id)),
} satisfies MockApi
