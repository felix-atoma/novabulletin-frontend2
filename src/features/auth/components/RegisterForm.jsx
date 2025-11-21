// features/auth/components/RegisterForm.jsx
import React, { useState } from 'react'
import { useAuth } from '../../../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, Phone, School, Users } from 'lucide-react'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'teacher',
    phone: '',
    schoolName: '',
    schoolId: '', // New field for selecting existing school
    address: '',
    studentId: '',
    teacherId: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  
  const { register, error, clearError } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    clearError()
    setSuccessMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (typeof register !== 'function') {
      console.error('Register function is not available')
      alert('Service d\'inscription indisponible. Veuillez réessayer plus tard.')
      return
    }
    
    setLoading(true)
    clearError()
    setSuccessMessage('')

    // Validation
    if (formData.password.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères')
      setLoading(false)
      return
    }

    // School name validation for directors
    if (formData.role === 'director' && !formData.schoolName.trim()) {
      alert('Le nom de l\'école est obligatoire pour les directeurs')
      setLoading(false)
      return
    }

    try {
      // Prepare data exactly as backend expects
      const submitData = {
        email: formData.email.trim(),
        password: formData.password,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        role: formData.role
      }

      // Add optional phone
      if (formData.phone.trim()) {
        submitData.phone = formData.phone.trim()
      }

      // Role-specific fields based on backend logic
      if (formData.role === 'director') {
        // Directors MUST provide schoolName (creates new school)
        submitData.schoolName = formData.schoolName.trim()
        if (formData.address.trim()) {
          submitData.address = formData.address.trim()
        }
      }

      if (formData.role === 'teacher') {
        // Teachers can optionally provide schoolName OR schoolId
        if (formData.schoolName.trim()) {
          submitData.schoolName = formData.schoolName.trim()
        }
        if (formData.schoolId.trim()) {
          submitData.schoolId = formData.schoolId.trim()
        }
        if (formData.teacherId.trim()) {
          submitData.teacherId = formData.teacherId.trim()
        }
      }

      if (formData.role === 'student') {
        // Students can optionally provide schoolId
        if (formData.schoolId.trim()) {
          submitData.schoolId = formData.schoolId.trim()
        }
        if (formData.studentId.trim()) {
          submitData.studentId = formData.studentId.trim()
        }
      }

      if (formData.role === 'parent') {
        // Parents can optionally provide schoolId and address
        if (formData.schoolId.trim()) {
          submitData.schoolId = formData.schoolId.trim()
        }
        if (formData.address.trim()) {
          submitData.address = formData.address.trim()
        }
      }
      
      console.log('Submitting registration data:', submitData)
      const result = await register(submitData)
      
      // Handle different success cases
      if (result.success) {
        if (result.requiresApproval) {
          // Teachers/Students without school need approval
          setSuccessMessage(
            '✅ Inscription réussie! Votre compte est en attente d\'approbation par l\'administrateur. ' +
            'Vous recevrez une notification une fois votre compte approuvé.'
          )
          
          // Reset form
          setFormData({
            email: '',
            password: '',
            firstName: '',
            lastName: '',
            role: 'teacher',
            phone: '',
            schoolName: '',
            schoolId: '',
            address: '',
            studentId: '',
            teacherId: ''
          })
          
          // Auto-redirect to login after 5 seconds
          setTimeout(() => {
            navigate('/login')
          }, 5000)
        } else {
          // Director/Parent/Teacher with school get immediate approval
          setSuccessMessage('✅ Inscription réussie! Redirection en cours...')
          setTimeout(() => {
            // Redirect based on role
            if (result.user.role === 'director') {
              navigate('/director/dashboard')
            } else if (result.user.role === 'parent') {
              navigate('/parent/dashboard')
            } else if (result.user.role === 'teacher') {
              navigate('/teacher/dashboard')
            } else {
              navigate('/dashboard')
            }
          }, 1500)
        }
      } else {
        throw new Error('Registration failed without error message')
      }
    } catch (err) {
      console.error('Registration error:', err)
      // Error is already handled by AuthContext
    } finally {
      setLoading(false)
    }
  }

  // Helper to determine if approval is needed
  const getApprovalStatus = () => {
    if (formData.role === 'director') {
      return { needsApproval: false, message: '✅ Compte activé immédiatement' }
    }
    if (formData.role === 'parent') {
      return { needsApproval: false, message: '✅ Compte activé immédiatement' }
    }
    if (formData.role === 'teacher') {
      if (formData.schoolName || formData.schoolId) {
        return { needsApproval: false, message: '✅ Activation immédiate si école valide' }
      }
      return { needsApproval: true, message: '⚠️ Nécessite l\'approbation (aucune école spécifiée)' }
    }
    if (formData.role === 'student') {
      if (formData.schoolId) {
        return { needsApproval: false, message: '✅ Activation immédiate si école valide' }
      }
      return { needsApproval: true, message: '⚠️ Nécessite l\'approbation (aucune école spécifiée)' }
    }
    return { needsApproval: true, message: '⚠️ Nécessite l\'approbation' }
  }

  const approvalStatus = getApprovalStatus()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">NB</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Créer un compte NovaBulletin
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Rejoignez notre système de gestion des bulletins scolaires
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {successMessage && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">{successMessage}</p>
                  {successMessage.includes('attente') && (
                    <p className="text-xs text-green-600 mt-1">
                      Redirection automatique vers la page de connexion dans 5 secondes...
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                Prénom *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Votre prénom"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                Nom *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Votre nom"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Adresse email *
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Numéro de téléphone (optionnel)
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="+229 XX XX XX XX"
                value={formData.phone}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Rôle *
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Users className="h-5 w-5 text-gray-400" />
              </div>
              <select
                id="role"
                name="role"
                required
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                value={formData.role}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="teacher">Enseignant</option>
                <option value="director">Directeur</option>
                <option value="student">Élève</option>
                <option value="parent">Parent</option>
              </select>
            </div>
            
            {/* Approval status message */}
            <div className="mt-2 text-xs space-y-1">
              <p className={approvalStatus.needsApproval ? 'text-yellow-600' : 'text-green-600'}>
                {approvalStatus.message}
              </p>
              {formData.role === 'director' && (
                <p className="text-blue-600">
                  👑 Gestion complète de votre école dès l'inscription
                </p>
              )}
              {formData.role === 'teacher' && (
                <p className="text-purple-600">
                  📚 Spécifiez une école pour une activation immédiate
                </p>
              )}
              {formData.role === 'student' && (
                <p className="text-indigo-600">
                  🎓 Fournissez votre ID d'école pour une activation immédiate
                </p>
              )}
            </div>
          </div>

          {/* School Name (for directors - required) */}
          {formData.role === 'director' && (
            <div>
              <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">
                Nom de l'école *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <School className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="schoolName"
                  name="schoolName"
                  type="text"
                  required
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Nom de votre école"
                  value={formData.schoolName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Une nouvelle école sera créée avec ce nom
              </p>
            </div>
          )}

          {/* School Name or ID (for teachers - optional) */}
          {formData.role === 'teacher' && (
            <>
              <div>
                <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700">
                  Nom de l'école (optionnel)
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <School className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="schoolName"
                    name="schoolName"
                    type="text"
                    className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    placeholder="Nom de l'école"
                    value={formData.schoolName}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  OU fournissez l'ID de l'école ci-dessous
                </p>
              </div>

              <div>
                <label htmlFor="schoolId" className="block text-sm font-medium text-gray-700">
                  ID de l'école (optionnel)
                </label>
                <input
                  id="schoolId"
                  name="schoolId"
                  type="text"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="ID MongoDB de l'école"
                  value={formData.schoolId}
                  onChange={handleChange}
                  disabled={loading}
                />
                <p className="mt-1 text-sm text-gray-500">
                  Activation immédiate si école existante
                </p>
              </div>

              <div>
                <label htmlFor="teacherId" className="block text-sm font-medium text-gray-700">
                  ID Enseignant (optionnel)
                </label>
                <input
                  id="teacherId"
                  name="teacherId"
                  type="text"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Votre identifiant d'enseignant"
                  value={formData.teacherId}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </>
          )}

          {/* School ID (for students - optional) */}
          {formData.role === 'student' && (
            <>
              <div>
                <label htmlFor="schoolId" className="block text-sm font-medium text-gray-700">
                  ID de l'école (optionnel)
                </label>
                <input
                  id="schoolId"
                  name="schoolId"
                  type="text"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="ID MongoDB de l'école"
                  value={formData.schoolId}
                  onChange={handleChange}
                  disabled={loading}
                />
                <p className="mt-1 text-sm text-gray-500">
                  Activation immédiate si école existante
                </p>
              </div>

              <div>
                <label htmlFor="studentId" className="block text-sm font-medium text-gray-700">
                  ID Élève (optionnel)
                </label>
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="Votre identifiant d'élève"
                  value={formData.studentId}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </>
          )}

          {/* Address (for directors and parents) */}
          {(formData.role === 'director' || formData.role === 'parent') && (
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Adresse {formData.role === 'parent' ? '(optionnel)' : ''}
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="Votre adresse"
                value={formData.address}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          )}

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Mot de passe *
            </label>
            <div className="mt-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                className="appearance-none block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="Minimum 6 caractères"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-400" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Création du compte...
                </div>
              ) : (
                'Créer mon compte'
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Déjà un compte ?{' '}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                Se connecter
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterForm