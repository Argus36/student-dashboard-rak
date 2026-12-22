export type ApiResponse<T> = {
  data: T
  meta: {
    apiVersion: 'v1'
    source: 'mock' | 'core-api'
  }
}

export type StudentResource = {
  id: string
  firstName: string
  lastName: string
  middleName: string
  groupId: string
  email: string
}

export type GroupResource = {
  id: string
  code: string
  specialtyCode: string
  specialtyName: string
  course: number
  studyMode: 'full-time' | 'part-time'
}

export type TeacherResource = {
  id: string
  fullName: string
}

export type DisciplineResource = {
  id: string
  title: string
  teacherId: string
}

export type ScheduleResource = {
  id: string
  groupId: string
  disciplineId: string
  teacherId: string
  date: string
  startsAt: string
  endsAt: string
  room: string
  kind: 'lecture' | 'practice' | 'laboratory'
}

export type AttendanceResource = {
  id: string
  studentId: string
  scheduleId: string
  date: string
  status: 'present' | 'absent' | 'excused'
}

export type GradeResource = {
  id: string
  studentId: string
  disciplineId: string
  teacherId: string
  value: 3 | 4 | 5
  receivedAt: string
  workType: string
  comment?: string
}

export type CertificateExtensionResource = {
  id: string
  studentId: string
  documentType: string
  status: 'submitted' | 'processing' | 'ready'
  submittedAt: string
  estimatedReadyAt: string
  readyAt?: string
  language: string
  deliveryFormat: string
  purpose: string
}

export type NotificationExtensionResource = {
  id: string
  studentId: string
  title: string
  body: string
  publishedAt: string
  readAt?: string
  target: { resource: 'schedule' | 'announcement'; date?: string }
}

export type SupportMessageExtensionResource = {
  id: string
  studentId: string
  sender: 'student' | 'assistant'
  body: string
  sentAt: string
  mode: 'demo' | 'ai-service'
}

export type StudentApi = {
  getStudent(id: string): Promise<ApiResponse<StudentResource>>
  getGroups(): Promise<ApiResponse<GroupResource[]>>
  getDisciplines(): Promise<ApiResponse<DisciplineResource[]>>
  getTeachers(): Promise<ApiResponse<TeacherResource[]>>
  getSchedule(groupId: string, from: string, to: string): Promise<ApiResponse<ScheduleResource[]>>
  getAttendance(studentId: string): Promise<ApiResponse<AttendanceResource[]>>
  getGrades(studentId: string): Promise<ApiResponse<GradeResource[]>>
}
