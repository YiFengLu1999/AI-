
import React from 'react';

interface SymptomInputProps {
  symptoms: string;
  setSymptoms: (symptoms: string) => void;
  school: string;
  setSchool: (school: string) => void;
  onGetDiagnosis: () => void;
}

const TCM_SCHOOLS = [
  '综合学派',
  '伤寒派 (Shang Han)',
  '温病派 (Wen Bing)',
  '补土派 (Bu Tu)',
  '滋阴派 (Zi Yin)',
  '火神派 (Huo Shen)',
];

const SymptomInput: React.FC<SymptomInputProps> = ({ symptoms, setSymptoms, school, setSchool, onGetDiagnosis }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">您好，请描述您的不适症状</h2>
        <p className="text-slate-600">
          请详细说明您的主要症状、持续时间、伴随症状、以及任何可能相关的生活习惯或近期变化。描述越详细，AI的分析就越准确。
        </p>
      </div>
      
      <textarea
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        placeholder="例如：最近一周经常头痛，主要在太阳穴位置，下午加重，同时感觉口干舌燥，睡眠不佳，容易做梦..."
        className="w-full h-48 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow duration-200 resize-y"
        aria-label="Symptom Description"
      />

      <div>
        <label htmlFor="tcm-school" className="block text-sm font-medium text-slate-700 mb-2">
            请选择诊疗学派 (可选)
        </label>
        <select
            id="tcm-school"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            className="w-full p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow duration-200"
        >
            {TCM_SCHOOLS.map(s => <option key={s} value={s.split(' ')[0]}>{s}</option>)}
        </select>
      </div>

      <div className="text-center">
        <button
          onClick={onGetDiagnosis}
          className="bg-teal-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-teal-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
        >
          获取AI诊疗建议
        </button>
      </div>
    </div>
  );
};

export default SymptomInput;
