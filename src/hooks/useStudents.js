import { useState, useEffect } from 'react';
import { studentService } from '../features/students/services/studentService';

export const useStudents = (filters = {}) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0
  });

  const loadStudents = async (customFilters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentService.getAllStudents({
        ...filters,
        ...customFilters
      });
      
      if (response.success) {
        setStudents(response.data || []);
        setPagination(response.pagination || {
          page: 1,
          pages: 1,
          total: response.count || 0
        });
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return {
    students,
    loading,
    error,
    pagination,
    refetch: loadStudents,
    updateStudentStatus: async (studentId, isActive) => {
      try {
        await studentService.updateStudentStatus(studentId, { isActive });
        await loadStudents(); // Refresh the list
        return { success: true };
      } catch (err) {
        setError(err.message);
        return { success: false, error: err.message };
      }
    },
    deleteStudent: async (studentId) => {
      try {
        await studentService.deleteStudent(studentId);
        await loadStudents(); // Refresh the list
        return { success: true };
      } catch (err) {
        setError(err.message);
        return { success: false, error: err.message };
      }
    }
  };
};

export const useStudent = (studentId) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadStudent = async (id = studentId) => {
    if (!id || id === 'undefined') {
      setError('Student ID is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await studentService.getStudent(id);
      
      if (response.success) {
        setStudent(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading student:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentId) {
      loadStudent();
    }
  }, [studentId]);

  return {
    student,
    loading,
    error,
    refetch: loadStudent,
    updateStudent: async (studentData) => {
      try {
        const response = await studentService.updateStudent(studentId, studentData);
        if (response.success) {
          setStudent(response.data);
        }
        return response;
      } catch (err) {
        setError(err.message);
        return { success: false, error: err.message };
      }
    }
  };
};