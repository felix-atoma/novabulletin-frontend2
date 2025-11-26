export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CHANGE_PASSWORD: '/auth/change-password',
    UPDATE_PROFILE: '/auth/profile',
    PENDING_REGISTRATIONS: '/auth/pending-registrations',
    APPROVE_REGISTRATION: '/auth/approve-registration/:userId',
    REJECT_REGISTRATION: '/auth/reject-registration/:userId'
  },
  
  // Dashboard
  DASHBOARD: {
    STATS: '/dashboard/stats',
    ACTIVITY: '/dashboard/activity',
    EVENTS: '/dashboard/events',
    QUICK_ACTIONS: '/dashboard/quick-actions',
    ME: '/dashboard/me',
  },
  
  // School
  SCHOOL: {
    BASE: '/schools',
    ME: '/schools/me',
    STATS: '/schools/stats',
    CLASSES: '/schools/:id/classes',
    SUBJECTS: '/schools/:id/subjects',
    TEACHERS: '/schools/:id/teachers',
    STUDENTS: '/schools/:id/students',
  },
  
  // Students
  STUDENTS: {
    BASE: '/students',
    BY_CLASS: '/students/class/:classId',
    GRADES: '/students/:id/grades/:trimester',
    BULLETINS: '/students/:id/bulletins',
    STATS: '/students/:id/stats',
    PAYMENTS: '/students/:id/payments',
  },
  
  // Teachers
  TEACHERS: {
    BASE: '/teachers',
    ME: '/teachers/me',
    CLASSES: '/teachers/:id/classes',
    SUBJECTS: '/teachers/:id/subjects',
    STUDENTS: '/teachers/:id/students',
  },
  
  // Parents
  PARENTS: {
    BASE: '/parents',
    ME: '/parents/me',
    CHILDREN: '/parents/children',
    CHILD_BULLETINS: '/parents/children/:studentId/bulletins',
    CHILD_GRADES: '/parents/children/:studentId/grades/:trimester',
    PAYMENTS: '/parents/payments',
  },
  
  // Classes
  CLASSES: {
    BASE: '/classes',
    STUDENTS: '/classes/:id/students',
    SUBJECTS: '/classes/:id/subjects',
    STATS: '/classes/:id/stats/:trimester',
    GRADES: '/classes/:id/grades/:trimester',
    BULLETINS: '/classes/:id/bulletins/:trimester',
    TEACHER: '/classes/:id/teacher',
  },
  
  // Subjects
  SUBJECTS: {
    BASE: '/subjects',
    BY_LEVEL: '/subjects/level/:level',
    BY_SERIES: '/subjects/series/:series',
    TEACHERS: '/subjects/:id/teachers',
    GRADES: '/subjects/:id/grades/:trimester',
  },
  
  // Grades
  GRADES: {
    BASE: '/grades',
    BULK: '/grades/bulk',
    STUDENT: '/grades/student/:studentId/trimester/:trimester',
    CLASS: '/grades/class/:classId/subject/:subjectId/trimester/:trimester',
    PUBLISH: '/grades/:id/publish',
    IMPORT: '/grades/import/:classId/:subjectId/:trimester',
    EXPORT: '/grades/export/:classId/:subjectId/:trimester',
  },
  
  // Bulletins
  BULLETINS: {
    BASE: '/bulletins',
    STUDENT: '/bulletins/student/:studentId',
    CLASS: '/bulletins/class/:classId/trimester/:trimester',
    GENERATE: '/bulletins/generate',
    PUBLISH: '/bulletins/:id/publish',
    DOWNLOAD: '/bulletins/:id/download',
    PREVIEW: '/bulletins/preview',
  },
  
  // Statistics
  STATISTICS: {
    STUDENT: '/statistics/student/:studentId/trimester/:trimester',
    CLASS: '/statistics/class/:classId/trimester/:trimester',
    SUBJECT: '/statistics/subject/:subjectId/class/:classId/trimester/:trimester',
    RANKING: '/statistics/ranking/class/:classId/trimester/:trimester',
    DASHBOARD: '/statistics/dashboard',
    SCHOOL: '/statistics/school/:schoolId/trimester/:trimester',
    TEACHER: '/statistics/teacher/:teacherId/trimester/:trimester',
  },
  
  // Payments
  PAYMENTS: {
    BASE: '/payments',
    INITIATE: '/payments/initiate',
    VERIFY: '/payments/verify/:transactionId',
    HISTORY: '/payments/history',
    STATUS: '/payments/status/:studentId',
    OVERDUE: '/payments/overdue',
    STATS: '/payments/school/stats',
    STUDENT: '/payments/student/:studentId',
    PARENT: '/payments/parent/:parentId',
    RECEIPT: '/payments/:id/receipt',
  },
  
  // PDF
  PDF: {
    BULLETIN: '/pdf/bulletin/:bulletinId',
    PREVIEW: '/pdf/bulletin/preview',
    REPORT: '/pdf/report/class/:classId/trimester/:trimester',
    RECEIPT: '/pdf/receipt/payment/:paymentId',
    STUDENT_CARD: '/pdf/student/:studentId/card',
    CLASS_LIST: '/pdf/class/:classId/list',
  },
  
  // Users
  USERS: {
    BASE: '/users',
    PROFILE: '/users/profile',
    AVATAR: '/users/avatar',
    PASSWORD: '/users/password',
    STATUS: '/users/:id/status',
  },
}

// Helper function to build URLs with parameters
export const buildUrl = (template, params = {}) => {
  let url = template
  Object.keys(params).forEach(key => {
    url = url.replace(`:${key}`, encodeURIComponent(params[key]))
  })
  return url
}

// Helper function to get API URL with base
export const getApiUrl = (endpoint, params = {}) => {
  const urlTemplate = endpoint
  return buildUrl(urlTemplate, params)
}