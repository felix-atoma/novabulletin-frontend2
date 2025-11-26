// src/pages/SchoolsPage.js
import React, { useState } from 'react'
import { Plus, Building2, Users, BookOpen, TrendingUp } from 'lucide-react'
import { useSchool } from '../../../contexts/SchoolContext'
import { useAuth } from '../../../contexts/AuthContext'
import SchoolList from '../components/SchoolList'
import SchoolForm from '../components/SchoolForm'

const SchoolsPage = () => {
  const { user } = useAuth()
  const { school, schools, stats, loading, error, createSchool, updateSchool, deleteSchool } = useSchool()
  const [showForm, setShowForm] = useState(false)
  const [editingSchool, setEditingSchool] = useState(null)

  const handleCreateSchool = async (schoolData) => {
    try {
      await createSchool(schoolData)
      setShowForm(false)
    } catch (error) {
      console.error('Error creating school:', error)
      alert(error.response?.data?.message || 'Erreur lors de la création de l\'école')
    }
  }

  const handleUpdateSchool = async (schoolData) => {
    try {
      await updateSchool(editingSchool._id, schoolData)
      setEditingSchool(null)
      setShowForm(false)
    } catch (error) {
      console.error('Error updating school:', error)
      alert(error.response?.data?.message || 'Erreur lors de la modification de l\'école')
    }
  }

  const handleDeleteSchool = async (schoolId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette école ? Cette action est irréversible.')) {
      try {
        await deleteSchool(schoolId)
      } catch (error) {
        console.error('Error deleting school:', error)
        alert(error.response?.data?.message || 'Erreur lors de la suppression de l\'école')
      }
    }
  }

  const handleEditSchool = (school) => {
    setEditingSchool(school)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingSchool(null)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-sm text-gray-500">Chargement...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user.role === 'admin' ? 'Gestion des Écoles' : 'Mon École'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {user.role === 'admin' 
              ? 'Gérez toutes les écoles du système'
              : 'Informations et configuration de votre établissement'
            }
          </p>
        </div>
        
        {user.role === 'admin' && (
          <button 
            onClick={() => setShowForm(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle école
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      {/* Statistics for Single School View */}
      {user.role !== 'admin' && school && stats && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Élèves
                    </dt>
                    <dd className="text-lg font-semibold text-gray-900">
                      {stats.totalStudents || 0}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Enseignants
                    </dt>
                    <dd className="text-lg font-semibold text-gray-900">
                      {stats.totalTeachers || 0}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <BookOpen className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Classes
                    </dt>
                    <dd className="text-lg font-semibold text-gray-900">
                      {stats.totalClasses || 0}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Taux de réussite
                    </dt>
                    <dd className="text-lg font-semibold text-gray-900">
                      {stats.averageSuccessRate || 0}%
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* School Information for Non-Admin Users */}
      {user.role !== 'admin' && school && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  {school.name}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  {school.address}, {school.city}, {school.country}
                </p>
              </div>
              <button
                onClick={() => handleEditSchool(school)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Modifier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schools List for Admin */}
      {user.role === 'admin' && (
        <SchoolList
          schools={schools}
          onEdit={handleEditSchool}
          onDelete={handleDeleteSchool}
          loading={loading}
        />
      )}

      {/* School Form Modal */}
      {showForm && (
        <SchoolForm
          school={editingSchool}
          onSubmit={editingSchool ? handleUpdateSchool : handleCreateSchool}
          onClose={handleCloseForm}
          loading={loading}
        />
      )}
    </div>
  )
}

export default SchoolsPage