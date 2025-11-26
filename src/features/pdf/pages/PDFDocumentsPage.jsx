import React, { useState, useEffect } from 'react'
import { useAuth } from '../../../contexts/AuthContext'
import { 
  FileText, 
  Download, 
  Users, 
  Building, 
  Award, 
  BarChart3,
  Search,
  Filter,
  RefreshCw,
  Eye,
  FileCheck,
  BookOpen,
  UserCheck
} from 'lucide-react'
import { pdfService } from '../services/pdfService'
import { studentService } from '../../students/services/studentService'
import { classService } from '../../classes/services/classService'
import BulletinGenerator from '../components/BulletinGenerator'

const PDFDocumentsPage = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('bulletins')
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      setLoading(true)
      
      if (user.role !== 'student' && user.role !== 'parent') {
        const [studentsRes, classesRes] = await Promise.all([
          studentService.getAllStudents(),
          classService.getAllClasses()
        ])
        
        setStudents(studentsRes.data?.students || [])
        setClasses(classesRes.data?.classes || [])
      }
    } catch (err) {
      console.error('Error loading initial data:', err)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { 
      id: 'bulletins', 
      name: 'Bulletins', 
      icon: FileText, 
      description: 'Générer les bulletins trimestriels',
      roles: ['admin', 'director', 'teacher']
    }
  ]

  const filteredTabs = tabs.filter(tab => tab.roles.includes(user?.role))

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bonjour'
    if (hour < 18) return 'Bon après-midi'
    return 'Bonsoir'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des documents...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {getGreeting()}, {user?.firstName} 👋
          </h1>
          <p className="text-gray-600">
            Générez et téléchargez les documents officiels
          </p>
          <p className="text-sm text-gray-500 capitalize">
            Rôle: {user.role} • École: {user.school?.name || 'Non spécifiée'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={loadInitialData}
            disabled={loading}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${loading ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <FileCheck className="h-5 w-5 text-red-400 mr-2" />
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {filteredTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4 inline mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="bg-white shadow rounded-lg">
        <div className="p-6">
          {activeTab === 'bulletins' && (
            <BulletinGenerator 
              students={students}
              classes={classes}
              user={user}
            />
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Élèves total</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Classes</p>
              <p className="text-2xl font-bold text-gray-900">{classes.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Documents générés</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <UserCheck className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Trimestre actuel</p>
              <p className="text-2xl font-bold text-gray-900">1er</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PDFDocumentsPage