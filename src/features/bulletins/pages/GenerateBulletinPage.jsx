import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BulletinForm from './BulletinForm'

const GenerateBulletinPage = () => {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectedTrimester, setSelectedTrimester] = useState('')

  const handleSaveBulletin = (bulletinData) => {
    console.log('Saving bulletin:', bulletinData)
    // Add API call to save bulletin
    alert('Bulletin généré avec succès!')
    navigate('/bulletins')
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedStudent(null)
    setSelectedTrimester('')
  }

  const handleQuickGenerate = () => {
    if (selectedStudent && selectedTrimester) {
      setShowForm(true)
    } else {
      alert('Veuillez sélectionner un élève et un trimestre')
    }
  }

  const students = [
    { id: 1, name: 'Jean Dupont', class: '6ème A' },
    { id: 2, name: 'Marie Martin', class: '6ème A' },
    { id: 3, name: 'Pierre Lambert', class: '6ème B' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {showForm ? 'Générer un Bulletin' : 'Nouveau Bulletin'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {showForm ? 'Remplissez les informations du bulletin' : 'Sélectionnez un élève et un trimestre'}
        </p>
      </div>

      {!showForm ? (
        /* Selection Interface */
        <div className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Élève</label>
              <select
                value={selectedStudent?.id || ''}
                onChange={(e) => {
                  const student = students.find(s => s.id === parseInt(e.target.value))
                  setSelectedStudent(student || null)
                }}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              >
                <option value="">Sélectionnez un élève</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.class}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Trimestre</label>
              <select
                value={selectedTrimester}
                onChange={(e) => setSelectedTrimester(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              >
                <option value="">Sélectionnez un trimestre</option>
                <option value="1er Trimestre">1er Trimestre</option>
                <option value="2ème Trimestre">2ème Trimestre</option>
                <option value="3ème Trimestre">3ème Trimestre</option>
              </select>
            </div>

            <div className="md:col-span-2 flex justify-end space-x-4">
              <button
                onClick={() => navigate('/bulletins')}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
              >
                Retour
              </button>
              <button
                onClick={handleQuickGenerate}
                disabled={!selectedStudent || !selectedTrimester}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Commencer la saisie
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Bulletin Form */
        <BulletinForm
          student={selectedStudent}
          trimester={selectedTrimester}
          onSave={handleSaveBulletin}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}

export default GenerateBulletinPage