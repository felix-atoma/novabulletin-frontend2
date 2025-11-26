import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, User, Calendar, Users, BookOpen, AlertCircle, Loader } from 'lucide-react';
import { studentService } from '../services/studentService';
import { classService } from '../../class/services/classService';
import { useStudent } from '../../../hooks/useStudents';
import { useAuth } from '../../../contexts/AuthContext'; // Import auth context

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth(); // Get user from auth context
  const isEditing = !!id && id !== 'undefined';
  
  const { student, loading: studentLoading, error: studentError, updateStudent } = useStudent(id);
  const [classes, setClasses] = useState([]);
  const [classesLoading, setClassesLoading] = useState(false);
  const [classesError, setClassesError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    class: '',
    level: '',
    series: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    parents: [],
    school: user?.school?._id || user?.school || '' // Add school field from user context
  });

  // Load classes and student data
  useEffect(() => {
    loadClasses();
  }, []);

  useEffect(() => {
    if (isEditing && student) {
      setFormData({
        firstName: student.firstName || '',
        lastName: student.lastName || '',
        dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '',
        gender: student.gender || '',
        class: student.class?._id || '',
        level: student.level || '',
        series: student.series || '',
        enrollmentDate: student.enrollmentDate ? student.enrollmentDate.split('T')[0] : new Date().toISOString().split('T')[0],
        parents: student.parents || [],
        school: student.school?._id || student.school || user?.school?._id || user?.school || '' // Add school
      });
    }
  }, [student, isEditing, user]);

  const loadClasses = async () => {
    try {
      setClassesLoading(true);
      setClassesError('');
      const response = await classService.getAllClasses();
      
      if (response.success) {
        setClasses(Array.isArray(response.data) ? response.data : []);
      } else {
        setClassesError(response.message || 'Erreur lors du chargement des classes');
        setClasses([]);
      }
    } catch (err) {
      console.error('Error loading classes:', err);
      setClassesError(err.message || 'Erreur lors du chargement des classes');
      setClasses([]);
    } finally {
      setClassesLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');

      // Enhanced validation with school field
      const requiredFields = ['firstName', 'lastName', 'dateOfBirth', 'gender', 'class', 'level', 'school'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        setError('Veuillez remplir tous les champs obligatoires: ' + missingFields.map(field => {
          const fieldNames = {
            firstName: 'Prénom',
            lastName: 'Nom',
            dateOfBirth: 'Date de naissance',
            gender: 'Genre',
            class: 'Classe',
            level: 'Niveau',
            school: 'École'
          };
          return fieldNames[field] || field;
        }).join(', '));
        return;
      }

      // Prepare payload with proper data types
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        dateOfBirth: new Date(formData.dateOfBirth).toISOString(),
        gender: formData.gender,
        class: formData.class,
        level: formData.level,
        school: formData.school, // Include school field
        enrollmentDate: new Date(formData.enrollmentDate).toISOString()
      };

      // Add optional fields only if they have values
      if (formData.series) {
        payload.series = formData.series;
      }
      if (formData.parents && formData.parents.length > 0) {
        payload.parents = formData.parents;
      }

      // Debug: log the payload being sent
      console.log('📤 Student Form Payload:', JSON.stringify(payload, null, 2));

      let response;
      if (isEditing) {
        response = await studentService.updateStudent(id, payload);
      } else {
        response = await studentService.createStudent(payload);
      }

      if (response.success) {
        navigate('/students', { 
          state: { 
            message: `Élève ${isEditing ? 'modifié' : 'créé'} avec succès`,
            type: 'success'
          } 
        });
      } else {
        setError(response.message || 'Erreur lors de l\'opération');
      }
    } catch (err) {
      console.error('❌ Form submission error details:', {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status
      });
      
      // More specific error messages
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.message.includes('Network Error')) {
        setError('Erreur de connexion. Vérifiez votre connexion internet.');
      } else {
        setError(err.message || `Erreur lors de ${isEditing ? 'la modification' : 'la création'} de l'élève`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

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
  ];

  const series = [
    { value: 'générale', label: 'Générale' },
    { value: 'maths', label: 'Mathématiques' },
    { value: 'physique-chimie', label: 'Physique-Chimie' },
    { value: 'svt', label: 'SVT' },
    { value: 'ses', label: 'SES' },
    { value: 'histoire-géo', label: 'Histoire-Géographie' },
    { value: 'langues', label: 'Langues' },
    { value: 'humanités', label: 'Humanités' },
    { value: 'sti2d', label: 'STI2D' },
    { value: 'stl', label: 'STL' },
    { value: 'std2a', label: 'STD2A' },
    { value: 'stmg', label: 'STMG' },
    { value: 'st2s', label: 'ST2S' },
    { value: 'sthr', label: 'STHR' },
    { value: 's2tmd', label: 'S2TMD' }
  ];

  // Show loading state for classes or student data
  if ((isEditing && studentLoading) || classesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin h-8 w-8 text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">
            {isEditing && studentLoading ? 'Chargement des données de l\'élève...' : 'Chargement des classes...'}
          </p>
        </div>
      </div>
    );
  }

  if (isEditing && studentError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Erreur</h3>
          <p className="text-gray-600 mb-4">{studentError}</p>
          <button
            onClick={() => navigate('/students')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Modifier l\'Élève' : 'Nouvel Élève'}
          </h1>
          {!isEditing && user?.school?.name && (
            <p className="text-sm text-gray-600 mt-1">
              École: {user.school.name}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Personal Information */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Informations Personnelles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Entrez le prénom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Entrez le nom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date de naissance *
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                  max={new Date().toISOString().split('T')[0]}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Genre *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Sélectionnez</option>
                  <option value="male">Masculin</option>
                  <option value="female">Féminin</option>
                </select>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Informations Scolaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Classe *
                </label>
                {classesError ? (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                    <p className="text-yellow-800 text-sm">{classesError}</p>
                    <button
                      type="button"
                      onClick={loadClasses}
                      className="mt-2 text-yellow-700 hover:text-yellow-800 text-sm font-medium underline"
                    >
                      Réessayer
                    </button>
                  </div>
                ) : (
                  <select
                    name="class"
                    value={formData.class}
                    onChange={handleChange}
                    required
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Sélectionnez une classe</option>
                    {Array.isArray(classes) && classes.map(classItem => (
                      <option key={classItem._id} value={classItem._id}>
                        {classItem.name} - {classItem.level}
                      </option>
                    ))}
                  </select>
                )}
                {Array.isArray(classes) && classes.length === 0 && !classesError && (
                  <p className="text-sm text-gray-500 mt-1">Aucune classe disponible</p>
                )}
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

              {(formData.level === '2nde' || formData.level === '1ere' || formData.level === 'terminale') && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Série (Lycée)
                  </label>
                  <select
                    name="series"
                    value={formData.series}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Sélectionnez une série</option>
                    {series.map(serie => (
                      <option key={serie.value} value={serie.value}>
                        {serie.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date d'inscription
                </label>
                <input
                  type="date"
                  name="enrollmentDate"
                  value={formData.enrollmentDate}
                  onChange={handleChange}
                  max={new Date().toISOString().split('T')[0]}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Hidden school field for debugging */}
          {formData.school && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <p className="text-blue-800 text-sm">
                <strong>École associée:</strong> {user?.school?.name || `ID: ${formData.school}`}
              </p>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/students')}
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              <X className="h-4 w-4 mr-2" />
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading || classesError || !formData.school}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
            >
              {loading ? (
                <Loader className="animate-spin h-4 w-4 mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {loading ? 'Enregistrement...' : (isEditing ? 'Mettre à jour' : 'Créer l\'élève')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;