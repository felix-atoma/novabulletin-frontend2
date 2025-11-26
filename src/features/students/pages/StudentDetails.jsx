import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, User, School, BookOpen, Edit, AlertCircle } from 'lucide-react';
import { useStudent } from '../../../hooks/useStudents';
import { studentService } from '../services/studentService';

const StudentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { student, loading, error, refetch } = useStudent(id);
  const [bulletins, setBulletins] = useState([]);
  const [bulletinsLoading, setBulletinsLoading] = useState(false);

  useEffect(() => {
    if (student) {
      loadBulletins();
    }
  }, [student]);

  const loadBulletins = async () => {
    try {
      setBulletinsLoading(true);
      const response = await studentService.getStudentBulletins(id);
      if (response.success) {
        setBulletins(response.data.bulletins || []);
      }
    } catch (err) {
      console.error('Error loading bulletins:', err);
    } finally {
      setBulletinsLoading(false);
    }
  };

  const getLevelLabel = (level) => {
    const levels = {
      'ps': 'Petite Section', 'ms': 'Moyenne Section', 'gs': 'Grande Section',
      'cp': 'CP', 'ce1': 'CE1', 'ce2': 'CE2', 'cm1': 'CM1', 'cm2': 'CM2',
      '6e': '6ème', '5e': '5ème', '4e': '4ème', '3e': '3ème',
      '2nde': '2nde', '1ere': '1ère', 'terminale': 'Terminale',
      '2nde_tech': '2nde Techno', '1ere_tech': '1ère Techno', 'terminale_tech': 'Terminale Techno',
      '2nde_pro': '2nde Pro', '1ere_pro': '1ère Pro', 'terminale_pro': 'Terminale Pro'
    };
    return levels[level] || level;
  };

  const getSeriesLabel = (series) => {
    const seriesMap = {
      'générale': 'Générale',
      'maths': 'Mathématiques',
      'physique-chimie': 'Physique-Chimie',
      'svt': 'SVT',
      'ses': 'SES',
      'histoire-géo': 'Histoire-Géographie',
      'langues': 'Langues',
      'humanités': 'Humanités',
      'sti2d': 'STI2D',
      'stl': 'STL',
      'std2a': 'STD2A',
      'stmg': 'STMG',
      'st2s': 'ST2S',
      'sthr': 'STHR',
      's2tmd': 'S2TMD'
    };
    return seriesMap[series] || series;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données de l'élève...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Erreur</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate('/students')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Élève non trouvé</h3>
          <p className="text-gray-600 mb-4">
            L'élève que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <button
            onClick={() => navigate('/students')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/students')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {student.firstName} {student.lastName}
            </h1>
            <p className="text-sm text-gray-500">
              ID: {student.studentId} • {student.class?.name || 'Non assigné'}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate(`/students/${student._id}/edit`)}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
        >
          <Edit className="h-4 w-4 mr-2" />
          Modifier
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Informations Personnelles</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Nom complet</p>
                    <p className="text-sm text-gray-900">{student.firstName} {student.lastName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Date de naissance</p>
                    <p className="text-sm text-gray-900">
                      {student.dateOfBirth && new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Genre</p>
                    <p className="text-sm text-gray-900 capitalize">
                      {student.gender === 'male' ? 'Masculin' : 'Féminin'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <BookOpen className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Niveau</p>
                    <p className="text-sm text-gray-900">{getLevelLabel(student.level)}</p>
                  </div>
                </div>

                {student.series && (
                  <div className="flex items-center space-x-3">
                    <School className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Série/Filière</p>
                      <p className="text-sm text-gray-900">{getSeriesLabel(student.series)}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Date d'inscription</p>
                    <p className="text-sm text-gray-900">
                      {student.enrollmentDate && new Date(student.enrollmentDate).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="mt-6">
                <p className="text-sm font-medium text-gray-500">Statut</p>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    student.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {student.isActive ? 'Actif' : 'Inactif'}
                </span>
              </div>
            </div>
          </div>

          {/* School Information */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Informations Scolaires</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-500">Classe</p>
                  <p className="text-sm text-gray-900">
                    {student.class?.name || 'Non assigné'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Niveau</p>
                  <p className="text-sm text-gray-900">{getLevelLabel(student.level)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Établissement</p>
                  <p className="text-sm text-gray-900">
                    {student.school?.name || 'Non spécifié'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Date d'inscription</p>
                  <p className="text-sm text-gray-900">
                    {student.enrollmentDate && new Date(student.enrollmentDate).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bulletins Section */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Bulletins Scolaires</h2>
            </div>
            <div className="p-6">
              {bulletinsLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-2">Chargement des bulletins...</p>
                </div>
              ) : bulletins.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p>Aucun bulletin disponible pour cet élève</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bulletins.map((bulletin, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {bulletin.trimester === 1 ? '1er Trimestre' :
                             bulletin.trimester === 2 ? '2ème Trimestre' :
                             '3ème Trimestre'} - {bulletin.schoolYear}
                          </h4>
                          <p className="text-sm text-gray-500 mt-1">
                            Moyenne: {bulletin.overallAverage}/20 • 
                            Classement: {bulletin.ranking}/{bulletin.totalStudents || 'N/A'}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            bulletin.published
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {bulletin.published ? 'Publié' : 'En attente'}
                        </span>
                      </div>
                      {bulletin.teacherComment && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-md">
                          <p className="text-sm font-medium text-gray-700">Commentaire du professeur:</p>
                          <p className="text-sm text-gray-600 mt-1">{bulletin.teacherComment}</p>
                        </div>
                      )}
                      {bulletin.principalComment && (
                        <div className="mt-2 p-3 bg-blue-50 rounded-md">
                          <p className="text-sm font-medium text-blue-700">Commentaire du directeur:</p>
                          <p className="text-sm text-blue-600 mt-1">{bulletin.principalComment}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar - Parents Information */}
        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Parents / Tuteurs</h3>
            </div>
            <div className="p-6">
              {student.parents && student.parents.length > 0 ? (
                <div className="space-y-4">
                  {student.parents.map((parent, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">
                            {parent.parent?.firstName} {parent.parent?.lastName}
                          </h4>
                          <p className="text-xs text-gray-500 capitalize mt-1">
                            {parent.relationship === 'father' ? 'Père' : 
                             parent.relationship === 'mother' ? 'Mère' : 'Tuteur'}
                          </p>
                        </div>
                      </div>
                      {(parent.parent?.email || parent.parent?.phone) && (
                        <div className="space-y-1 text-xs">
                          {parent.parent?.email && (
                            <div className="flex items-center text-gray-500">
                              <Mail className="h-3 w-3 mr-2" />
                              {parent.parent.email}
                            </div>
                          )}
                          {parent.parent?.phone && (
                            <div className="flex items-center text-gray-500">
                              <Phone className="h-3 w-3 mr-2" />
                              {parent.parent.phone}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                  Aucun parent/tuteur assigné
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Actions Rapides</h3>
            </div>
            <div className="p-6 space-y-3">
              <Link
                to={`/students/${student._id}/grades`}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <School className="h-4 w-4 mr-2" />
                Voir les notes
              </Link>
              <Link
                to={`/students/${student._id}/bulletins`}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Voir les bulletins
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailPage;