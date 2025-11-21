import { useState, useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { gradeService } from '../features/grades/services/gradeService'

export const useGrades = () => {
  const queryClient = useQueryClient()

  // Get all grades
  const { 
    data: grades = [], 
    isLoading: loading, 
    error,
    refetch 
  } = useQuery({
    queryKey: ['grades'],
    queryFn: async () => {
      const response = await gradeService.getAllGrades()
      return response.data.grades || response.data
    }
  })

  // Create grade mutation
  const createGradeMutation = useMutation({
    mutationFn: gradeService.createGrade,
    onSuccess: () => {
      queryClient.invalidateQueries(['grades'])
    }
  })

  // Update grade mutation
  const updateGradeMutation = useMutation({
    mutationFn: ({ gradeId, gradeData }) => gradeService.updateGrade(gradeId, gradeData),
    onSuccess: () => {
      queryClient.invalidateQueries(['grades'])
    }
  })

  // Delete grade mutation
  const deleteGradeMutation = useMutation({
    mutationFn: gradeService.deleteGrade,
    onSuccess: () => {
      queryClient.invalidateQueries(['grades'])
    }
  })

  const createGrade = async (gradeData) => {
    return await createGradeMutation.mutateAsync(gradeData)
  }

  const updateGrade = async (gradeId, gradeData) => {
    return await updateGradeMutation.mutateAsync({ gradeId, gradeData })
  }

  const deleteGrade = async (gradeId) => {
    return await deleteGradeMutation.mutateAsync(gradeId)
  }

  const getGradesByStudent = (studentId) => {
    return grades.filter(grade => grade.studentId === studentId)
  }

  const getGradesBySubject = (subjectId) => {
    return grades.filter(grade => grade.subjectId === subjectId)
  }

  const getGradesByClass = (classId) => {
    return grades.filter(grade => grade.classId === classId)
  }

  return {
    grades,
    loading,
    error: error?.message || null,
    refetch,
    createGrade,
    updateGrade,
    deleteGrade,
    getGradesByStudent,
    getGradesBySubject,
    getGradesByClass,
    isCreating: createGradeMutation.isPending,
    isUpdating: updateGradeMutation.isPending,
    isDeleting: deleteGradeMutation.isPending
  }
}