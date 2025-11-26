import React, { useState, useEffect } from 'react'
import { useClasses } from '../../../hooks/useClasses'
import { useSubjects } from '../../../hooks/useSubjects'
import GradeEntryForm from '../components/GradeEntryForm'

const GradeEntryPage = () => {
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [selectedTrimester, setSelectedTrimester] = useState('first')
  
  const { classes, loading: classesLoading } = useClasses()
  const { subjects, loading: subjectsLoading } = useSubjects()

  // Ensure subjects is always an array and filter safely
  const filteredSubjects = Array.isArray(subjects) 
    ? subjects.filter(subject => {
        if (!selectedClass) return true;
        const selectedClassObj = classes.find(c => c._id === selectedClass);
        return selectedClassObj && subject.level === selectedClassObj.level;
      })
    : [];

  // Ensure classes is always an array
  const classList = Array.isArray(classes) ? classes : [];

  const trimesters = [
    { value: 'first', label: '1er Trimestre' },
    { value: 'second', label: '2ème Trimestre' },
    { value: 'third', label: '3ème Trimestre' }
  ]

  // Reset subject when class changes
  useEffect(() => {
    setSelectedSubject('');
  }, [selectedClass]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Saisie des Notes</h1>
        <p className="text-gray-600">
          Entrez les notes et appréciations des élèves
        </p>
      </div>

      {/* Sélecteurs */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Paramètres de saisie
          </h3>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Classe
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                disabled={classesLoading}
              >
                <option value="">Sélectionnez une classe</option>
                {classList.map(classItem => (
                  <option key={classItem._id} value={classItem._id}>
                    {classItem.name} - {classItem.level}
                  </option>
                ))}
              </select>
              {classesLoading && (
                <p className="text-xs text-gray-500 mt-1">Chargement des classes...</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Matière
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                disabled={!selectedClass || subjectsLoading}
              >
                <option value="">Sélectionnez une matière</option>
                {filteredSubjects.map(subject => (
                  <option key={subject._id} value={subject._id}>
                    {subject.name} (Coef: {subject.coefficient})
                  </option>
                ))}
              </select>
              {subjectsLoading && (
                <p className="text-xs text-gray-500 mt-1">Chargement des matières...</p>
              )}
              {selectedClass && filteredSubjects.length === 0 && !subjectsLoading && (
                <p className="text-xs text-gray-500 mt-1">Aucune matière trouvée pour cette classe</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trimestre
              </label>
              <select
                value={selectedTrimester}
                onChange={(e) => setSelectedTrimester(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              >
                {trimesters.map(trimester => (
                  <option key={trimester.value} value={trimester.value}>
                    {trimester.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire de saisie */}
      {selectedClass && selectedSubject && (
        <GradeEntryForm
          classId={selectedClass}
          subjectId={selectedSubject}
          trimester={selectedTrimester}
        />
      )}

      {(!selectedClass || !selectedSubject) && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Sélection requise
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  Veuillez sélectionner une classe et une matière pour commencer la saisie des notes.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GradeEntryPage