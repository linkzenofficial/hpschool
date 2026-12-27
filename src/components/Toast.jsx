import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export default function Toast() {
  const { toast, closeToast } = useSchool();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-bounce-in shadow-2xl rounded-2xl overflow-hidden border border-slate-200 glass-panel">
      <div className={`p-4 flex items-start space-x-3 ${
        isSuccess ? 'bg-emerald-50/90 text-emerald-950 border-l-4 border-l-emerald-600' :
        isError ? 'bg-rose-50/90 text-rose-950 border-l-4 border-l-rose-600' :
        'bg-blue-50/90 text-blue-950 border-l-4 border-l-royal-600'
      }`}>
        <div className="flex-shrink-0 mt-0.5">
          {isSuccess && <CheckCircle className="w-5 h-5 text-emerald-600" />}
          {isError && <AlertCircle className="w-5 h-5 text-rose-600" />}
          {!isSuccess && !isError && <Info className="w-5 h-5 text-royal-600" />}
        </div>
        <div className="flex-1 text-sm font-medium leading-relaxed pr-2">
          {toast.message}
        </div>
        <button 
          onClick={closeToast}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

