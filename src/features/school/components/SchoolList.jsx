// src/components/schools/SchoolList.js
import React from 'react'
import { Building2, MapPin, Phone, Mail, Users, Edit, Trash2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

const SchoolList = ({ schools, onEdit, onDelete, loading }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-sm text-gray-500">Chargement des écoles...</span>
      </div>
    )
  }

  if (!schools || schools.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-sm font-medium text-gray-900">Aucune école</h3>
        <p className="mt-1 text-sm text-gray-500">
          Commencez par créer votre première école.
        </p>
        <Link
          to="/schools/new"
          className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Créer une école
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {schools.map((school) => (
          <li key={school._id}>
            <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    {school.logo ? (
                      <img
                        className="h-12 w-12 rounded-lg object-cover"
                        src={school.logo}
                        alt={`Logo ${school.name}`}
                      />
                    ) : (
                      <div className="h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-primary-600" />
                      </div>
                    )}
                  </div>
                  <div className="ml-4">
                    <div className="flex items-center">
                      <h4 className="text-lg font-medium text-gray-900">
                        {school.name}
                      </h4>
                      <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        school.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {school.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-gray-500 space-y-1">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {school.address}, {school.city}, {school.country}
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        {school.phone}
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {school.email}
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {school.levels?.map((level) => (
                        <span
                          key={level}
                          className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {level}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {/* Price Configuration */}
                  <div className="text-right mr-4">
                    <div className="text-sm font-medium text-gray-900">
                      Configuration des frais
                    </div>
                    <div className="text-xs text-gray-500 space-y-1">
                      {school.paymentConfig?.primaryPrice && (
                        <div>Primaire: {formatCurrency(school.paymentConfig.primaryPrice)}</div>
                      )}
                      {school.paymentConfig?.collegePrice && (
                        <div>Collège: {formatCurrency(school.paymentConfig.collegePrice)}</div>
                      )}
                      {school.paymentConfig?.highSchoolPrice && (
                        <div>Lycée: {formatCurrency(school.paymentConfig.highSchoolPrice)}</div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <button
                    onClick={() => onEdit(school)}
                    className="text-blue-600 hover:text-blue-900 p-2 rounded hover:bg-blue-50 transition-colors"
                    title="Modifier"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(school._id)}
                    className="text-red-600 hover:text-red-900 p-2 rounded hover:bg-red-50 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Director Info */}
              {school.director && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-1" />
                    Directeur: {school.director.firstName} {school.director.lastName}
                    {school.director.email && (
                      <span className="ml-2">({school.director.email})</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SchoolList