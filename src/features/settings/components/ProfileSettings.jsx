import React from 'react'
import { Settings, ChevronRight, CheckCircle, XCircle } from 'lucide-react'

const SettingsList = ({ settings, onSettingSelect, activeCategory = 'general' }) => {
  const categories = [
    {
      id: 'general',
      name: 'Général',
      description: 'Informations de base de l\'école',
      icon: Settings,
      items: [
        { id: 'school-info', name: 'Informations école', description: 'Nom, adresse, contact' },
        { id: 'academic-year', name: 'Année scolaire', description: 'Configuration année en cours' }
      ]
    },
    {
      id: 'academic',
      name: 'Académique',
      description: 'Paramètres pédagogiques',
      icon: Settings,
      items: [
        { id: 'grading', name: 'Système de notation', description: 'Configuration des notes' },
        { id: 'subjects', name: 'Matières', description: 'Gestion des matières' },
        { id: 'classes', name: 'Classes', description: 'Configuration des classes' }
      ]
    },
    {
      id: 'features',
      name: 'Fonctionnalités',
      description: 'Activation des modules',
      icon: Settings,
      items: [
        { id: 'bulletin-feature', name: 'Bulletins', description: 'Génération des bulletins', enabled: true },
        { id: 'payment-feature', name: 'Paiements', description: 'Gestion des frais', enabled: true },
        { id: 'attendance-feature', name: 'Présence', description: 'Suivi de présence', enabled: true },
        { id: 'parent-feature', name: 'Portail parent', description: 'Accès parents', enabled: false }
      ]
    },
    {
      id: 'users',
      name: 'Utilisateurs',
      description: 'Gestion des comptes',
      icon: Settings,
      items: [
        { id: 'teachers', name: 'Enseignants', description: 'Gestion des professeurs' },
        { id: 'administrators', name: 'Administrateurs', description: 'Gestion des admins' },
        { id: 'permissions', name: 'Permissions', description: 'Droits d\'accès' }
      ]
    },
    {
      id: 'system',
      name: 'Système',
      description: 'Paramètres techniques',
      icon: Settings,
      items: [
        { id: 'backup', name: 'Sauvegarde', description: 'Sauvegarde des données' },
        { id: 'import-export', name: 'Import/Export', description: 'Transfert de données' },
        { id: 'maintenance', name: 'Maintenance', description: 'Paramètres système' }
      ]
    }
  ]

  const activeCategoryData = categories.find(cat => cat.id === activeCategory)

  return (
    <div className="bg-white shadow rounded-lg">
      {/* Category Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSettingSelect && onSettingSelect(category.id)}
              className={`${
                activeCategory === category.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              {category.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Settings List */}
      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900">{activeCategoryData?.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{activeCategoryData?.description}</p>
        </div>

        <div className="space-y-3">
          {activeCategoryData?.items.map((item) => (
            <div
              key={item.id}
              onClick={() => onSettingSelect && onSettingSelect(activeCategory, item.id)}
              className="group flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-150"
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <Settings className="h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {item.enabled !== undefined && (
                  <div className="flex items-center space-x-1">
                    {item.enabled ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-gray-400" />
                    )}
                    <span className={`text-xs font-medium ${
                      item.enabled ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {item.enabled ? 'Activé' : 'Désactivé'}
                    </span>
                  </div>
                )}
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        {activeCategory === 'system' && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-900 mb-4">Actions Rapides</h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Sauvegarder la base de données
              </button>
              <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Vider le cache
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SettingsList