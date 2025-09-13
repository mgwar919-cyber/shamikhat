
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white py-6">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} منظمة شامخات. كل الحقوق محفوظة.</p>
        <p className="mt-2 text-sm text-gray-400">مصمم بحب لتمكين المرأة</p>
      </div>
    </footer>
  );
};

export default Footer;
