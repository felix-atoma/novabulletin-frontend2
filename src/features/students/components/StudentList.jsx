import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Edit, Trash2, Eye, Users, User } from 'lucide-react';

const StudentList = ({ 
  students, 
  loading, 
  onStatusUpdate, 
  onDeleteStudent, 
  onEditStudent, 
  onViewStudent 
}) => {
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

  const getGenderLabel = (gender) => {
    return gender === 'male' ? 'Garçon' : 'Fille';
  };

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-gray-600">Chargement des élèves...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Élève
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Classe
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Niveau
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Parents
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      {student.photo ? (
                        <img
                          className="h-10 w-10 rounded-full"
                          src={student.photo}
                          alt={`${student.firstName} ${student.lastName}`}
                        />
                      ) : (
                        <User className="h-5 w-5 text-primary-600" />
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {student.firstName} {student.lastName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {getGenderLabel(student.gender)} • 
                        {student.dateOfBirth && ` ${new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}`}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-mono">{student.studentId}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{student.class?.name || 'Non assigné'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {getLevelLabel(student.level)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {student.parents?.length > 0 
                      ? `${student.parents.length} parent(s)` 
                      : 'Aucun parent'
                    }
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => onStatusUpdate(student._id, !student.isActive)}
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      student.isActive 
                        ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {student.isActive ? 'Actif' : 'Inactif'}
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => onViewStudent(student._id)}
                      className="text-primary-600 hover:text-primary-900 p-1 rounded"
                      title="Voir détails"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEditStudent(student._id)}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded"
                      title="Modifier"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDeleteStudent(student._id)}
                      className="text-red-600 hover:text-red-900 p-1 rounded"
                      title="Désactiver"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {students.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun élève trouvé</h3>
            <p className="mt-1 text-sm text-gray-500">
              Aucun élève ne correspond aux critères de recherche.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;