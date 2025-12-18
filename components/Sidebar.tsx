import React from 'react';
import { Download, Trash2, Globe, FileText, LayoutDashboard } from 'lucide-react';
import { BusinessProfile, Language } from '../types';

interface SidebarProps {
  profile: BusinessProfile;
  language: Language;
  setLanguage: (lang: Language) => void;
  onClearHistory: () => void;
  onDownloadHistory: () => void;
  onEditProfile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  profile,
  language,
  setLanguage,
  onClearHistory,
  onDownloadHistory,
  onEditProfile
}) => {
  return (
    <div className="w-full md:w-80 bg-white border-r border-slate-200 flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <div>
            <h1 className="font-bold text-lg text-slate-900 tracking-tight">BizInsight AI</h1>
            <p className="text-xs text-slate-500">Strategic Business Analyst</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Business Profile</h3>
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 shadow-sm">
            <div className="mb-3">
              <span className="text-xs text-slate-500 block">Industry</span>
              <span className="font-medium text-sm text-slate-800">{profile.industry || 'Not Set'}</span>
            </div>
            <div className="mb-3">
              <span className="text-xs text-slate-500 block">Size</span>
              <span className="font-medium text-sm text-slate-800">{profile.companySize}</span>
            </div>
            <div className="mb-3">
              <span className="text-xs text-slate-500 block">Target</span>
              <span className="font-medium text-sm text-slate-800 truncate" title={profile.targetMarket}>{profile.targetMarket || 'Not Set'}</span>
            </div>
             <button 
                onClick={onEditProfile}
                className="w-full mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium text-center py-1.5 border border-blue-100 rounded-md hover:bg-blue-50 transition-colors"
            >
                Edit Profile
            </button>
          </div>
        </div>

        <div className="mb-6">
           <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Settings</h3>
           <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg hover:border-slate-300 transition-colors">
                  <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-500" />
                      <span className="text-sm text-slate-700">Language</span>
                  </div>
                  <button 
                    onClick={() => setLanguage(language === Language.ENGLISH ? Language.URDU : Language.ENGLISH)}
                    className="text-xs font-semibold bg-slate-100 px-2 py-1 rounded hover:bg-slate-200 text-slate-700 w-16 text-center"
                  >
                    {language}
                  </button>
              </div>
           </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <button 
            onClick={onDownloadHistory}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
        >
            <Download className="w-4 h-4" />
            Export Chat (TXT)
        </button>
        <button 
            onClick={onClearHistory}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition-colors"
        >
            <Trash2 className="w-4 h-4" />
            Clear History
        </button>
      </div>
    </div>
  );
};