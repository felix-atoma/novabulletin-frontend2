import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { Users, GraduationCap, Check, X, Clock, Search } from 'lucide-react';

const RegistrationApproval = () => {
  const { getPendingRegistrations, approveRegistration, rejectRegistration, user } = useAuth();
  const [pendingRegistrations, setPendingRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user?.role === 'director' || user?.role === 'admin') {
      fetchPendingRegistrations();
    }
  }, [user]);

  const fetchPendingRegistrations = async () => {
    try {
      setLoading(true);
      const response = await getPendingRegistrations();
      setPendingRegistrations(response.data?.registrations || []);
    } catch (error) {
      console.error('Error fetching pending registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId, userData) => {
    try {
      setProcessing(prev => ({ ...prev, [userId]: 'approving' }));
      
      const approvalData = {
        schoolId: user.school?._id, // Use admin's school
        classId: null, // Can be set based on requirements
        additionalData: {
          level: 'college',
          gender: 'male'
        }
      };

      await approveRegistration(userId, approvalData);
      await fetchPendingRegistrations(); // Refresh list
    } catch (error) {
      console.error('Error approving registration:', error);
      alert('Erreur lors de l\'approbation: ' + error.message);
    } finally {
      setProcessing(prev => ({ ...prev, [userId]: false }));
    }
  };

  const handleReject = async (userId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir rejeter cette inscription ?')) {
      return;
    }

    try {
      setProcessing(prev => ({ ...prev, [userId]: 'rejecting' }));
      
      const reason = prompt('Raison du rejet (optionnel):');
      await rejectRegistration(userId, { reason });
      await fetchPendingRegistrations(); // Refresh list
    } catch (error) {
      console.error('Error rejecting registration:', error);
      alert('Erreur lors du rejet: ' + error.message);
    } finally {
      setProcessing(prev => ({ ...prev, [userId]: false }));
    }
  };

  const filteredRegistrations = pendingRegistrations.filter(reg => 
    reg.user?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.user?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.user?.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Approbation des inscriptions
          </h1>
          <p className="text-gray-600">
            Gérer les demandes d'inscription en attente
          </p>
        </div>
        <button
          onClick={fetchPendingRegistrations}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          <Clock className="h-4 w-4 mr-2" />
          Actualiser
        </button>
      </div>

      {/* Search */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Rechercher par nom, email ou rôle..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    En attente
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {pendingRegistrations.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Enseignants
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {pendingRegistrations.filter(r => r.user?.role === 'teacher').length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <GraduationCap className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Élèves
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {pendingRegistrations.filter(r => r.user?.role === 'student').length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Registrations List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredRegistrations.length === 0 ? (
            <li className="px-6 py-12 text-center">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                Aucune inscription en attente
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Toutes les inscriptions ont été traitées.
              </p>
            </li>
          ) : (
            filteredRegistrations.map((registration) => (
              <li key={registration.user._id}>
                <div className="px-4 py-4 flex items-center justify-between sm:px-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      {registration.user.role === 'teacher' ? (
                        <Users className="h-8 w-8 text-blue-600" />
                      ) : (
                        <GraduationCap className="h-8 w-8 text-green-600" />
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center">
                        <h4 className="text-sm font-medium text-gray-900">
                          {registration.user.firstName} {registration.user.lastName}
                        </h4>
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                          {registration.user.role}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {registration.user.email}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Inscrit le {new Date(registration.user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleApprove(registration.user._id, registration)}
                      disabled={processing[registration.user._id]}
                      className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-green-600 hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                    >
                      {processing[registration.user._id] === 'approving' ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-1"></div>
                      ) : (
                        <Check className="h-4 w-4 mr-1" />
                      )}
                      Approuver
                    </button>
                    
                    <button
                      onClick={() => handleReject(registration.user._id)}
                      disabled={processing[registration.user._id]}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm leading-5 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                    >
                      {processing[registration.user._id] === 'rejecting' ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-1"></div>
                      ) : (
                        <X className="h-4 w-4 mr-1" />
                      )}
                      Rejeter
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default RegistrationApproval;