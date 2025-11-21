import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-4 px-6 text-center">
      <div className="text-sm text-gray-600">
        <p>
          © {new Date().getFullYear()} NovaBulletin - Système de Gestion des Bulletins Scolaires
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Destiné aux écoles francophones du Togo et Ghana
        </p>
      </div>
    </footer>
  );
};

export default Footer;