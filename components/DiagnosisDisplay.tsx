
import React from 'react';
import { TcmDiagnosis } from '../types';
import { BookOpen, Pill, BrainCircuit } from './icons';

interface DiagnosisDisplayProps {
  diagnosis: TcmDiagnosis;
}

interface DiagnosisSectionProps {
  title: string;
  content: string;
  icon: React.ReactNode;
}

const DiagnosisSection: React.FC<DiagnosisSectionProps> = ({ title, content, icon }) => (
  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200/80">
    <div className="flex items-center mb-3">
      <div className="mr-3 text-teal-600">{icon}</div>
      <h3 className="text-lg font-bold text-slate-700">{title}</h3>
    </div>
    <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-li:text-slate-600 whitespace-pre-wrap font-sans">
      {content}
    </div>
  </div>
);


const DiagnosisDisplay: React.FC<DiagnosisDisplayProps> = ({ diagnosis }) => {
  const { analysis, treatment, reasoning } = diagnosis.diagnosis;

  return (
    <div className="mt-4 space-y-6">
      <DiagnosisSection
        title="病情解析"
        content={analysis}
        icon={<BookOpen className="w-6 h-6" />}
      />
      <DiagnosisSection
        title="治疗建议"
        content={treatment}
        icon={<Pill className="w-6 h-6" />}
      />
      <DiagnosisSection
        title="思考过程"
        content={reasoning}
        icon={<BrainCircuit className="w-6 h-6" />}
      />
    </div>
  );
};

export default DiagnosisDisplay;
