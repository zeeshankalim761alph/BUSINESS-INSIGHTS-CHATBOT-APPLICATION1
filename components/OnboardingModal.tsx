import React, { useState } from 'react';
import { BusinessProfile } from '../types';
import { Briefcase, Building2, Target, AlertCircle, ArrowRight } from 'lucide-react';

interface OnboardingModalProps {
  initialProfile: BusinessProfile;
  onSave: (profile: BusinessProfile) => void;
  isOpen: boolean;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ initialProfile, onSave, isOpen }) => {
  const [profile, setProfile] = useState<BusinessProfile>(initialProfile);
  
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.industry && profile.targetMarket) {
        onSave(profile);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        <div className="bg-blue-600 p-6">
            <h2 className="text-2xl font-bold text-white mb-1">Welcome to BizInsight</h2>
            <p className="text-blue-100 text-sm">Let's tailor the AI to your business needs.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-500" /> Industry / Business Type
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. E-commerce, SaaS, Retail Bakery"
              value={profile.industry}
              onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-blue-500" /> Company Size
            </label>
            <div className="grid grid-cols-3 gap-2">
                {(['Startup', 'SME', 'Enterprise'] as const).map((size) => (
                    <button
                        key={size}
                        type="button"
                        onClick={() => setProfile({ ...profile, companySize: size })}
                        className={`py-2 px-3 text-sm rounded-lg border transition-all ${
                            profile.companySize === size
                            ? 'bg-blue-50 border-blue-500 text-blue-700 font-semibold'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-blue-500" /> Target Market
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. Gen Z in Urban Areas, Small Business Owners"
              value={profile.targetMarket}
              onChange={(e) => setProfile({ ...profile, targetMarket: e.target.value })}
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-blue-500" /> Current Challenges
            </label>
            <textarea
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[80px]"
              placeholder="e.g. Increasing customer retention, Reducing operational costs..."
              value={profile.challenges}
              onChange={(e) => setProfile({ ...profile, challenges: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl mt-4 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          >
            Start Consulting <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};