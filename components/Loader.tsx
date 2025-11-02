
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4">
      <div className="w-16 h-16 border-4 border-teal-500 border-dashed rounded-full animate-spin"></div>
      <p className="text-slate-600 font-medium text-lg">AI 正在为您辨证论治，请稍候...</p>
    </div>
  );
};

export default Loader;
