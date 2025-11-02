
import React from 'react';
import { Stethoscope } from './icons';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto py-4 px-4 md:px-8">
        <div className="flex items-center space-x-3">
          <Stethoscope className="w-8 h-8 text-teal-600" />
          <h1 className="text-2xl font-bold text-slate-800 tracking-wide">
            AI 中医诊疗助手
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
