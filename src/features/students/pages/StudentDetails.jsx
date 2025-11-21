import React, { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Edit, Trash2, User, BookOpen, Award, BarChart3 } from 'lucide-react'

const StudentDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true)
      try {
        // Simulate API call
        setTimeout(() => {
          const mockStudent = {
            _id: id,
            studentId: 'STU-2024-001',
            firstName: 'Jean',
            lastName: 'Dupont',
            gender: 'male',
            dateOfBirth: '2010-05-15',
            email: 'jean.dupont@school.com',
            phone: '+33 1 23 45 67 89',
            address: {
              street: '123 Rue de la République',
              city: 'Paris',
              postalCode: '75001',
              country: 'France'
            },
            class: {
              _id: 'class1',
              name: '6ème A',
              teacher: 'Mme. Martin'
            },
            level: 'secondary',
            isActive: true,
            enrollmentDate: '2023-09-01',
            parentInfo: {
              father: {
                name: 'Pierre Dupont',
                phone: '+33 1 23 45 67 90',
                email: 'pierre.dupont@email.com'
              },
              mother: {
                name: 'Marie Dupont',
                phone: '+33 1 23 45 67 91',
                email: 'marie.dupont@email.com'
              }
            },
            grades: [
              { subject: 'Mathématiques', grade: 16, date: '2024-01-15' },
              { subject: 'Français', grade: 14, date: '2024-01-10' },
              { subject: 'Histoire', grade: 15, date: '2024-01-12' },
              { subject: 'Sciences', grade: 17, date: '2024-01-08' }
            ],
            attendance: {
              present: 45,
              absent: 3,
              late: 2
            }
          }
          setStudent(mockStudent)
          setLoading(false)
        }, 1000)
      } catch (error) {
        console.error('Error fetching student:', error)
        setLoading(false)
      }
    }

    fetchStudent()
  }, [id])

  const handleDelete = async () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élève ?')) {
      // Add delete logic here
      console.log('Deleting student:', id)
      navigate('/students')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Élève non trouvé</h3>
          <p className="mt-1 text-sm text-gray-500">
            L'élève que vous recherchez n'existe pas.
          </p>
          <Link
            to="/students"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à la liste
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/students"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à la liste des élèves
          </Link>
        </div>

        {/* Student Header Card */}
        <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
          <div className="px-6 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex-shrink-0">
                  <div className="h-24 w-24 bg-primary-100 rounded-full flex items-center justify-center text-2xl font-bold text-primary-800">
                    {student.firstName[0]}{student.lastName[0]}
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    {student.firstName} {student.lastName}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      {student.email}
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      {student.phone}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {student.address.city}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex space-x-3">
                <Link
                  to={`/students/${student._id}/edit`}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </Link>
                <button
                  onClick={handleDelete}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white shadow rounded-lg mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Vue générale', icon: User },
                { id: 'academic', name: 'Scolarité', icon: BookOpen },
                { id: 'grades', name: 'Notes', icon: Award },
                { id: 'attendance', name: 'Présence', icon: BarChart3 },
              ].map((tab) => {
                const IconComponent = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {tab.name}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Informations personnelles</h3>
                  <dl className="grid grid-cols-1 gap-4">
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Date de naissance</dt>
                      <dd className="mt-1 text-sm text-gray-900 flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}
                      </dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Genre</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {student.gender === 'male' ? 'Garçon' : 'Fille'}
                      </dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Adresse</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {student.address.street}<br />
                        {student.address.postalCode} {student.address.city}<br />
                        {student.address.country}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Parent Information */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Informations parentales</h3>
                  <div className="space-y-4">
                    {student.parentInfo.father && (
                      <div className="bg-gray-50 px-4 py-3 rounded-lg">
                        <h4 className="text-sm font-medium text-gray-900">Père</h4>
                        <div className="mt-1 text-sm text-gray-500">
                          <div>{student.parentInfo.father.name}</div>
                          <div className="flex items-center mt-1">
                            <Mail className="h-3 w-3 mr-1" />
                            {student.parentInfo.father.email}
                          </div>
                          <div className="flex items-center mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {student.parentInfo.father.phone}
                          </div>
                        </div>
                      </div>
                    )}
                    {student.parentInfo.mother && (
                      <div className="bg-gray-50 px-4 py-3 rounded-lg">
                        <h4 className="text-sm font-medium text-gray-900">Mère</h4>
                        <div className="mt-1 text-sm text-gray-500">
                          <div>{student.parentInfo.mother.name}</div>
                          <div className="flex items-center mt-1">
                            <Mail className="h-3 w-3 mr-1" />
                            {student.parentInfo.mother.email}
                          </div>
                          <div className="flex items-center mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {student.parentInfo.mother.phone}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'academic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Informations scolaires</h3>
                  <dl className="space-y-4">
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Classe</dt>
                      <dd className="mt-1 text-sm text-gray-900">{student.class?.name || 'Non assigné'}</dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Professeur principal</dt>
                      <dd className="mt-1 text-sm text-gray-900">{student.class?.teacher || 'Non assigné'}</dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Niveau</dt>
                      <dd className="mt-1 text-sm text-gray-900 capitalize">{student.level}</dd>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 rounded-lg">
                      <dt className="text-sm font-medium text-gray-500">Date d'inscription</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {new Date(student.enrollmentDate).toLocaleDateString('fr-FR')}
                      </dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Statut</h3>
                  <div className="bg-gray-50 px-4 py-3 rounded-lg">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      student.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {student.isActive ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'grades' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Dernières notes</h3>
                <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Matière
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Note
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {student.grades.map((grade, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {grade.subject}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {grade.grade}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(grade.date).toLocaleDateString('fr-FR')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">{student.attendance.present}</div>
                  <div className="text-sm text-green-800 mt-1">Présences</div>
                </div>
                <div className="bg-red-50 p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-red-600">{student.attendance.absent}</div>
                  <div className="text-sm text-red-800 mt-1">Absences</div>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg text-center">
                  <div className="text-2xl font-bold text-yellow-600">{student.attendance.late}</div>
                  <div className="text-sm text-yellow-800 mt-1">Retards</div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Taux de présence</h4>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-green-600 h-4 rounded-full" 
                      style={{ 
                        width: `${(student.attendance.present / (student.attendance.present + student.attendance.absent + student.attendance.late)) * 100}%` 
                      }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    {((student.attendance.present / (student.attendance.present + student.attendance.absent + student.attendance.late)) * 100).toFixed(1)}% de présence
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDetail