import apiClient from './api/apiClient';
import { ENDPOINTS, buildUrl } from './api/endpoints';

class TeacherService {
  // Get all teachers
  async getAllTeachers(schoolId) {
    const response = await apiClient.get(ENDPOINTS.TEACHERS.BASE, {
      params: schoolId ? { schoolId } : {}
    });
    return response.data;
  }

  // Get teacher by ID
  async getTeacherById(teacherId) {
    const response = await apiClient.get(
      buildUrl(`${ENDPOINTS.TEACHERS.BASE}/:id`, { id: teacherId })
    );
    return response.data;
  }

  // Get current teacher profile
  async getMyProfile() {
    const response = await apiClient.get(ENDPOINTS.TEACHERS.ME);
    return response.data;
  }

  // Create a new teacher
  async createTeacher(teacherData) {
    const response = await apiClient.post(ENDPOINTS.TEACHERS.BASE, teacherData);
    return response.data;
  }

  // Update teacher
  async updateTeacher(teacherId, updateData) {
    const response = await apiClient.patch(
      buildUrl(`${ENDPOINTS.TEACHERS.BASE}/:id`, { id: teacherId }),
      updateData
    );
    return response.data;
  }

  // Delete teacher
  async deleteTeacher(teacherId) {
    const response = await apiClient.delete(
      buildUrl(`${ENDPOINTS.TEACHERS.BASE}/:id`, { id: teacherId })
    );
    return response.data;
  }

  // Get teacher's classes
  async getTeacherClasses(teacherId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.CLASSES, { id: teacherId })
    );
    return response.data;
  }

  // Get current teacher's classes
  async getMyClasses() {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.CLASSES, { id: 'me' })
    );
    return response.data;
  }

  // Get teacher's subjects
  async getTeacherSubjects(teacherId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.SUBJECTS, { id: teacherId })
    );
    return response.data;
  }

  // Get current teacher's subjects
  async getMySubjects() {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.SUBJECTS, { id: 'me' })
    );
    return response.data;
  }

  // Get teacher's students
  async getTeacherStudents(teacherId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.STUDENTS, { id: teacherId })
    );
    return response.data;
  }

  // Get current teacher's students
  async getMyStudents() {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.TEACHERS.STUDENTS, { id: 'me' })
    );
    return response.data;
  }

  // Get teacher statistics
  async getTeacherStats(teacherId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.STATISTICS.TEACHER, { 
        teacherId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get current teacher's statistics
  async getMyStats(trimester = 'first') {
    const myProfile = await this.getMyProfile();
    return this.getTeacherStats(myProfile.id, trimester);
  }

  // Get classes taught by teacher with detailed information
  async getTeacherClassesWithDetails(teacherId) {
    const classes = await this.getTeacherClasses(teacherId);
    
    const enrichedClasses = await Promise.all(
      classes.map(async (classItem) => {
        try {
          const [students, subjects] = await Promise.all([
            this.getClassStudents(classItem.id),
            this.getClassSubjects(classItem.id)
          ]);
          
          return {
            ...classItem,
            students,
            subjects
          };
        } catch (error) {
          console.error(`Error enriching class ${classItem.id}:`, error);
          return classItem;
        }
      })
    );
    
    return enrichedClasses;
  }

  // Get students in a specific class
  async getClassStudents(classId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.CLASSES.STUDENTS, { id: classId })
    );
    return response.data;
  }

  // Get subjects in a specific class
  async getClassSubjects(classId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.CLASSES.SUBJECTS, { id: classId })
    );
    return response.data;
  }

  // Get class statistics
  async getClassStats(classId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.CLASSES.STATS, { 
        id: classId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get class bulletins
  async getClassBulletins(classId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.CLASSES.BULLETINS, { 
        id: classId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get grades for a class and subject
  async getClassGrades(classId, subjectId, trimester) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.GRADES.CLASS, { 
        classId, 
        subjectId, 
        trimester 
      })
    );
    return response.data;
  }

  // Enter single grade
  async enterGrade(gradeData) {
    const response = await apiClient.post(ENDPOINTS.GRADES.BASE, gradeData);
    return response.data;
  }

  // Submit grades in bulk
  async submitBulkGrades(gradesData) {
    const response = await apiClient.post(ENDPOINTS.GRADES.BULK, gradesData);
    return response.data;
  }

  // Publish grade
  async publishGrade(gradeId) {
    const response = await apiClient.patch(
      buildUrl(ENDPOINTS.GRADES.PUBLISH, { id: gradeId })
    );
    return response.data;
  }

  // Import grades
  async importGrades(classId, subjectId, trimester, gradesData) {
    const response = await apiClient.post(
      buildUrl(ENDPOINTS.GRADES.IMPORT, { 
        classId, 
        subjectId, 
        trimester 
      }),
      gradesData
    );
    return response.data;
  }

  // Export grades
  async exportGrades(classId, subjectId, trimester) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.GRADES.EXPORT, { 
        classId, 
        subjectId, 
        trimester 
      }),
      {
        responseType: 'blob'
      }
    );
    return response.data;
  }

  // Generate bulletins for a class
  async generateClassBulletins(classId, trimester) {
    const response = await apiClient.post(ENDPOINTS.BULLETINS.GENERATE, {
      classId,
      trimester
    });
    return response.data;
  }

  // Get student bulletins
  async getStudentBulletins(studentId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.BULLETINS.STUDENT, { studentId })
    );
    return response.data;
  }

  // Publish bulletin
  async publishBulletin(bulletinId) {
    const response = await apiClient.patch(
      buildUrl(ENDPOINTS.BULLETINS.PUBLISH, { id: bulletinId })
    );
    return response.data;
  }

  // Download bulletin PDF
  async downloadBulletinPDF(bulletinId) {
    const response = await apiClient.post(
      buildUrl(ENDPOINTS.BULLETINS.DOWNLOAD, { id: bulletinId }),
      {},
      {
        responseType: 'blob'
      }
    );
    return response.data;
  }

  // Get teacher's dashboard data
  async getTeacherDashboard() {
    const [profile, classes, subjects, stats, recentActivity] = await Promise.all([
      this.getMyProfile(),
      this.getMyClasses(),
      this.getMySubjects(),
      this.getMyStats(),
      this.getRecentActivity()
    ]);

    return {
      profile,
      classes,
      subjects,
      stats,
      recentActivity
    };
  }

  // Get recent activity for teacher
  async getRecentActivity() {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.ACTIVITY);
    return response.data;
  }

  // Get dashboard stats
  async getDashboardStats() {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.STATS);
    return response.data;
  }

  // Search teachers
  async searchTeachers(query, schoolId) {
    const response = await apiClient.get(ENDPOINTS.TEACHERS.BASE, {
      params: {
        search: query,
        schoolId
      }
    });
    return response.data;
  }

  // Get teachers by school
  async getTeachersBySchool(schoolId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.SCHOOL.TEACHERS, { id: schoolId })
    );
    return response.data;
  }

  // Update teacher avatar
  async updateAvatar(avatarFile) {
    const formData = new FormData();
    formData.append('avatar', avatarFile);

    const response = await apiClient.post(
      ENDPOINTS.USERS.AVATAR,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }

  // Update teacher profile
  async updateProfile(profileData) {
    const response = await apiClient.patch(
      ENDPOINTS.USERS.PROFILE,
      profileData
    );
    return response.data;
  }

  // Change password
  async changePassword(passwordData) {
    const response = await apiClient.patch(
      ENDPOINTS.USERS.PASSWORD,
      passwordData
    );
    return response.data;
  }

  // Export teacher data
  async exportTeacherData(teacherId) {
    const response = await apiClient.get(
      buildUrl(`${ENDPOINTS.TEACHERS.BASE}/:id/export`, { id: teacherId }),
      {
        responseType: 'blob'
      }
    );
    return response.data;
  }

  // Get student grades for current teacher
  async getStudentGrades(studentId, trimester) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.GRADES.STUDENT, { 
        studentId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get class ranking
  async getClassRanking(classId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.STATISTICS.RANKING, { 
        classId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get subject statistics
  async getSubjectStats(subjectId, classId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.STATISTICS.SUBJECT, { 
        subjectId, 
        classId, 
        trimester 
      })
    );
    return response.data;
  }

  // Get school statistics
  async getSchoolStats(schoolId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.STATISTICS.SCHOOL, { 
        schoolId, 
        trimester 
      })
    );
    return response.data;
  }

  // Generate PDF report for class
  async generateClassReport(classId, trimester = 'first') {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.PDF.REPORT, { 
        classId, 
        trimester 
      }),
      {
        responseType: 'blob'
      }
    );
    return response.data;
  }

  // Generate class list PDF
  async generateClassListPDF(classId) {
    const response = await apiClient.get(
      buildUrl(ENDPOINTS.PDF.CLASS_LIST, { classId }),
      {
        responseType: 'blob'
      }
    );
    return response.data;
  }
}

// Create and export a singleton instance
export const teacherService = new TeacherService();

export default TeacherService;