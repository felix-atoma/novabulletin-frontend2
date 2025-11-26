import React from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Clock, Mail, Phone, LogOut } from 'lucide-react';

const PendingApproval = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              En attente d'approbation
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Votre compte est en cours de vérification par l'administrateur
            </p>
          </div>

          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <Clock className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Statut: En attente
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    Votre inscription en tant que <strong>{user?.role}</strong> nécessite une approbation administrative.
                    Vous recevrez une notification par email une fois votre compte approuvé.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {user && (
            <div className="mt-6 bg-gray-50 rounded-md p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">
                Vos informations d'inscription:
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">👤</span>
                  <span>{user.firstName} {user.lastName}</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">🎯</span>
                  <span className="capitalize">{user.role}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-4">
            <button
              onClick={handleLogout}
              className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Se déconnecter
            </button>
            
            <div className="text-center">
              <Link 
                to="/login" 
                className="text-sm text-blue-600 hover:text-blue-500"
              >
                Retour à la connexion
              </Link>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-center text-xs text-gray-500">
              <p>Pour toute question concernant votre inscription,</p>
              <p className="mt-1">
                contactez l'administration au{' '}
                <span className="font-medium">+229 XX XX XX XX</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingApproval;