export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  
  // School
  SCHOOL: {
    BASE: '/schools',
    STATS: '/schools/stats',
  },
  
  // Students
  STUDENTS: {
    BASE: '/students',
    BY_CLASS: '/students/class',
    GRADES: '/students/:id/grades/:trimester',
    BULLETINS: '/students/:id/bulletins',
  },
  
  // Parents
  PARENTS: {
    ME: '/parents/me',
    CHILDREN: '/parents/children',
    CHILD_BULLETINS: '/parents/children/:studentId/bulletins',
  },
  
  // Classes
  CLASSES: {
    BASE: '/classes',
    STUDENTS: '/classes/:id/students',
    SUBJECTS: '/classes/:id/subjects',
    STATS: '/classes/:id/stats/:trimester',
  },
  
  // Subjects
  SUBJECTS: {
    BASE: '/subjects',
    BY_LEVEL: '/subjects/level/:level',
    BY_SERIES: '/subjects/series/:series',
  },
  
  // Grades
  GRADES: {
    BASE: '/grades',
    BULK: '/grades/bulk',
    STUDENT: '/grades/student/:studentId/trimester/:trimester',
    CLASS: '/grades/class/:classId/subject/:subjectId/trimester/:trimester',
  },
  
  // Bulletins
  BULLETINS: {
    BASE: '/bulletins',
    STUDENT: '/bulletins/student/:studentId',
    CLASS: '/bulletins/class/:classId/trimester/:trimester',
    GENERATE: '/bulletins',
    PUBLISH: '/bulletins/:id/publish',
  },
  
  // Statistics
  STATISTICS: {
    STUDENT: '/statistics/student/:studentId/trimester/:trimester',
    CLASS: '/statistics/class/:classId/trimester/:trimester',
    SUBJECT: '/statistics/subject/:subjectId/class/:classId/trimester/:trimester',
    RANKING: '/statistics/ranking/class/:classId/trimester/:trimester',
    DASHBOARD: '/statistics/dashboard',
  },
  
  // Payments
  PAYMENTS: {
    INITIATE: '/payments/initiate',
    VERIFY: '/payments/verify/:transactionId',
    HISTORY: '/payments/history',
    STATUS: '/payments/status/:studentId',
    OVERDUE: '/payments/overdue',
    STATS: '/payments/school/stats',
  },
  
  // PDF
  PDF: {
    BULLETIN: '/pdf/bulletin/:bulletinId',
    PREVIEW: '/pdf/bulletin/preview',
    REPORT: '/pdf/report/class/:classId/trimester/:trimester',
    RECEIPT: '/pdf/receipt/payment/:paymentId',
  },
}