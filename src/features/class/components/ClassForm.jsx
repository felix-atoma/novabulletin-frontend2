import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save, X, BookOpen, Users, User, AlertCircle } from 'lucide-react'
import { classService } from '../services/classService'
import { teacherService } from '../../../services/teacherService'
import { subjectService } from '../../subjects/services/subjectService'

const ClassForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [teachers, setTeachers] = useState([])
  const [subjects, setSubjects] = useState([])
  const [availableSeries, setAvailableSeries] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    level: '',
    series: '',
    teacher: '',
    capacity: 35,
    subjects: [],
    academicYear: '2024-2025',
    description: '',
    isActive: true
  })

  const isEditing = !!id

  useEffect(() => {
    loadTeachers()
    loadSubjects()
    if (isEditing) {
      loadClass()
    }
  }, [id])

  // Mettre à jour les séries disponibles quand le niveau change
  useEffect(() => {
    if (classService.levelRequiresSeries(formData.level)) {
      classService.getAvailableSeries(formData.level).then(response => {
        if (response.status === 'success') {
          setAvailableSeries(response.data.series || [])
        }
      })
    } else {
      setAvailableSeries([])
      setFormData(prev => ({ ...prev, series: '' }))
    }
  }, [formData.level])

  const loadTeachers = async () => {
    try {
      const response = await teacherService.getAllTeachers()
      setTeachers(Array.isArray(response.data) ? response.data : [])
    } catch (err) {
      console.error('Error loading teachers:', err)
      setTeachers([])
    }
  }

  const loadSubjects = async () => {
    try {
      const response = await subjectService.getAllSubjects()
      const subjectsData = response.data || response || []
      setSubjects(Array.isArray(subjectsData) ? subjectsData : [])
    } catch (err) {
      console.error('Error loading subjects:', err)
      setSubjects([])
    }
  }

  const loadClass = async () => {
    try {
      setLoading(true)
      const response = await classService.getClass(id)
      if (response.status === 'success') {
        const classData = response.data.class
        
        const classSubjects = classData.subjects || []
        const subjectIds = Array.isArray(classSubjects) 
          ? classSubjects.map(s => s._id || s) 
          : []

        setFormData({
          name: classData.name || '',
          level: classData.level || '',
          series: classData.series || '',
          teacher: classData.teacher?._id || classData.teacher || '',
          capacity: classData.capacity || 35,
          subjects: subjectIds,
          academicYear: classData.academicYear || '2024-2025',
          description: classData.description || '',
          isActive: classData.isActive ?? true
        })
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement de la classe')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError('')

      // Validation
      if (!formData.name || !formData.level) {
        throw new Error('Le nom et le niveau sont obligatoires')
      }

      if (classService.levelRequiresSeries(formData.level) && !formData.series) {
        throw new Error('La série est obligatoire pour les niveaux lycée')
      }

      const submitData = {
        ...formData,
        subjects: Array.isArray(formData.subjects) ? formData.subjects : [],
        series: classService.levelRequiresSeries(formData.level) ? formData.series : null
      }

      let response
      if (isEditing) {
        response = await classService.updateClass(id, submitData)
      } else {
        response = await classService.createClass(submitData)
      }

      if (response.status === 'success') {
        navigate('/classes')
      } else {
        setError(response.message)
      }
    } catch (err) {
      setError(err.message || `Erreur lors de ${isEditing ? 'la modification' : 'la création'} de la classe`)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubjectChange = (subjectId) => {
    setFormData(prev => ({
      ...prev,
      subjects: Array.isArray(prev.subjects) 
        ? prev.subjects.includes(subjectId)
          ? prev.subjects.filter(id => id !== subjectId)
          : [...prev.subjects, subjectId]
        : [subjectId]
    }))
  }

  const levels = [
    { value: 'ps', label: 'Petite Section' },
    { value: 'ms', label: 'Moyenne Section' },
    { value: 'gs', label: 'Grande Section' },
    { value: 'cp', label: 'CP' },
    { value: 'ce1', label: 'CE1' },
    { value: 'ce2', label: 'CE2' },
    { value: 'cm1', label: 'CM1' },
    { value: 'cm2', label: 'CM2' },
    { value: '6e', label: '6ème' },
    { value: '5e', label: '5ème' },
    { value: '4e', label: '4ème' },
    { value: '3e', label: '3ème' },
    { value: '2nde', label: '2nde' },
    { value: '1ere', label: '1ère' },
    { value: 'terminale', label: 'Terminale' }
  ]

  const academicYears = [
    '2023-2024',
    '2024-2025',
    '2025-2026'
  ]

  const safeSubjects = Array.isArray(subjects) ? subjects : []

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Modifier la Classe' : 'Nouvelle Classe'}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Basic Information */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Informations de Base</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de la classe *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Ex: 6ème A, Terminale S..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Niveau *
                </label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Sélectionnez un niveau</option>
                  {levels.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Series Field - Only show for lycée levels */}
              {classService.levelRequiresSeries(formData.level) && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Série *
                  </label>
                  <select
                    name="series"
                    value={formData.series}
                    onChange={handleChange}
                    required
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Sélectionnez une série</option>
                    {availableSeries.map(series => (
                      <option key={series} value={series}>
                        {classService.getSeriesLabel(series)}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-sm text-gray-500">
                    La série est obligatoire pour les classes de lycée
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Professeur principal
                </label>
                <select
                  name="teacher"
                  value={formData.teacher}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Sélectionnez un professeur</option>
                  {Array.isArray(teachers) && teachers.map(teacher => (
                    <option key={teacher._id} value={teacher._id}>
                      {teacher.firstName} {teacher.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacité
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  min="1"
                  max="50"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Année scolaire
                </label>
                <select
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  {academicYears.map(year => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Description optionnelle de la classe..."
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Classe active
                </label>
              </div>
            </div>
          </div>

          {/* Subjects Selection */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Matières enseignées</h2>
            {safeSubjects.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2">Aucune matière disponible</p>
                <button
                  type="button"
                  onClick={() => navigate('/subjects')}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  Gérer les matières
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {safeSubjects.map(subject => (
                  <label key={subject._id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Array.isArray(formData.subjects) && formData.subjects.includes(subject._id)}
                      onChange={() => handleSubjectChange(subject._id)}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <div className="flex-1">
                      <span className="text-sm font-medium text-gray-900">{subject.name}</span>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Coef. {subject.coefficient || 1}</span>
                        <span>{subject.code}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/classes')}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              <X className="h-4 w-4 mr-2" />
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Enregistrement...' : (isEditing ? 'Mettre à jour' : 'Créer la classe')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClassForm