import React, { useState, useEffect } from 'react'
import { useAuth } from '../../../contexts/AuthContext'
import { parentService } from '../services/parentService'
import BulletinAccess from '../components/BulletinAccess'
import { Users, BookOpen, Mail, Phone } from 'lucide-react'

const ParentPortalPage = () => {
  const { user } = useAuth()
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChildren()
  }, [])

  const loadChildren = async () => {
    try {
      const response = await parentService.getChildren()
      setChildren(response.data.children)
      if (response.data.children.length > 0) {
        setSelectedChild(response.data.children[0].student._id)
      }
    } catch (error) {
      console.error('Erreur chargement enfants:', error)
    } finally {
      setLoading(false)
    }
  }

  const currentChild = children.find(child => child.student._id === selectedChild)

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Espace Parent</h1>
        <p className="text-gray-600">
          Consultez les bulletins et informations de vos enfants
        </p>
      </div>

      {children.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <Users className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun enfant trouvé</h3>
          <p className="mt-1 text-sm text-gray-500">
            Aucun enfant n'est actuellement associé à votre compte.
          </p>
        </div>
      ) : (
        <>
          {/* Sélection des enfants */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Mes Enfants
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {children.map((child) => (
                  <div
                    key={child.student._id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedChild === child.student._id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedChild(child.student._id)}
                  >
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-800 font-medium text-sm">
                          {child.student.firstName[0]}{child.student.lastName[0]}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {child.student.firstName} {child.student.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {child.student.class?.name} • {child.relationship}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Informations de l'enfant sélectionné */}
          {currentChild && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Informations personnelles */}
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    Informations
                  </h3>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Nom complet</dt>
                      <dd className="text-sm text-gray-900">
                        {currentChild.student.firstName} {currentChild.student.lastName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">ID Élève</dt>
                      <dd className="text-sm text-gray-900 font-mono">
                        {currentChild.student.studentId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Classe</dt>
                      <dd className="text-sm text-gray-900">
                        {currentChild.student.class?.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Niveau</dt>
                      <dd className="text-sm text-gray-900 capitalize">
                        {currentChild.student.level}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Contact école */}
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    Contact École
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {user.school?.email || 'contact@ecole.com'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {user.school?.phone || '+228 XX XX XX XX'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Accès rapide */}
              <div className="bg-white shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    Actions Rapides
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => window.location.href = '/payments'}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center"
                    >
                      <BookOpen className="h-4 w-4 mr-2 text-gray-400" />
                      Paiement des frais
                    </button>
                    <button
                      onClick={() => window.location.href = '/parent#bulletins'}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md flex items-center"
                    >
                      <BookOpen className="h-4 w-4 mr-2 text-gray-400" />
                      Consulter les bulletins
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bulletins de l'enfant sélectionné */}
          {currentChild && (
            <BulletinAccess
              studentId={currentChild.student._id}
              studentName={`${currentChild.student.firstName} ${currentChild.student.lastName}`}
            />
          )}
        </>
      )}
    </div>
  )
}

export default ParentPortalPage