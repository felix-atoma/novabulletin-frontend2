import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Clock, LogOut } from 'lucide-react';

const PendingApprovalPage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <div className="mx-auto h-20 w-20 bg-yellow-100 rounded-full flex items-center justify-center">
            <Clock className="h-10 w-10 text-yellow-600" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            En attente d'approbation
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Votre compte est en cours de vérification par l'administrateur
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Statut du compte
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  <strong>Nom:</strong> {user?.firstName} {user?.lastName}
                </p>
                <p>
                  <strong>Email:</strong> {user?.email}
                </p>
                <p>
                  <strong>Rôle:</strong> {user?.role}
                </p>
                <p className="mt-2">
                  Vous recevrez un email une fois votre compte approuvé.
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Se déconnecter
        </button>
      </div>
    </div>
  );
};

export default PendingApprovalPage;