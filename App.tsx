
import React, { useState, useCallback } from 'react';
import { TcmDiagnosis } from './types';
import { getTcmDiagnosis } from './services/geminiService';
import Header from './components/Header';
import SymptomInput from './components/SymptomInput';
import DiagnosisDisplay from './components/DiagnosisDisplay';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import { Leaf, BotMessageSquare } from './components/icons';

const App: React.FC = () => {
  const [symptoms, setSymptoms] = useState<string>('');
  const [school, setSchool] = useState<string>('综合学派');
  const [diagnosis, setDiagnosis] = useState<TcmDiagnosis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetDiagnosis = useCallback(async () => {
    if (!symptoms.trim()) {
      setError('请输入您的病情描述。');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setDiagnosis(null);

    try {
      const result = await getTcmDiagnosis(symptoms, school);
      setDiagnosis(result);
    } catch (e) {
      console.error(e);
      setError('无法获取诊疗建议，请稍后重试。可能是API密钥配置有误或网络问题。');
    } finally {
      setIsLoading(false);
    }
  }, [symptoms, school]);

  const resetState = useCallback(() => {
    setSymptoms('');
    setDiagnosis(null);
    setError(null);
    setIsLoading(false);
    setSchool('综合学派');
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center">
      <Header />
      <main className="w-full max-w-4xl mx-auto p-4 md:p-8 flex-grow">
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200">
          {!diagnosis && !isLoading && (
            <SymptomInput
              symptoms={symptoms}
              setSymptoms={setSymptoms}
              school={school}
              setSchool={setSchool}
              onGetDiagnosis={handleGetDiagnosis}
            />
          )}

          {isLoading && <Loader />}
          
          {error && <ErrorMessage message={error} />}

          {diagnosis && (
            <div className="animate-fade-in">
              <div className="flex items-start space-x-4 mb-8">
                 <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                   <Leaf className="w-6 h-6 text-teal-600" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-slate-700">您的诊疗请求</h2>
                     <div className="mt-2 text-slate-600 bg-slate-100/80 p-4 rounded-lg space-y-3">
                        <div>
                          <strong className="text-slate-700">症状描述:</strong>
                          <p className="italic mt-1">{symptoms}</p>
                        </div>
                        <div className="border-t border-slate-200 my-2"></div>
                        <div>
                          <strong className="text-slate-700">选用学派:</strong>
                          <p className="font-semibold text-teal-700 mt-1">{school}</p>
                        </div>
                    </div>
                 </div>
              </div>

               <div className="flex items-start space-x-4">
                 <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                   <BotMessageSquare className="w-6 h-6 text-indigo-600" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-slate-700">AI 中医专家 ({school}) 建议</h2>
                    <DiagnosisDisplay diagnosis={diagnosis} />
                 </div>
              </div>
              
              <div className="text-center mt-8">
                <button
                  onClick={resetState}
                  className="bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-teal-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
                >
                  开始新的诊疗
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <footer className="w-full text-center p-4 text-xs text-slate-500">
        <p>本应用提供的所有信息仅供参考，不能替代专业医疗建议。如有任何健康问题，请咨询执业医师。</p>
        <p>&copy; 2024 AI 中医诊疗助手</p>
      </footer>
    </div>
  );
};

export default App;
