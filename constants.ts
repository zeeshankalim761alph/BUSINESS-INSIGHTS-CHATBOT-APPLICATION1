import { BusinessProfile, Language } from './types';

export const INITIAL_PROFILE: BusinessProfile = {
  industry: '',
  companySize: 'Startup',
  targetMarket: '',
  challenges: ''
};

export const QUICK_ACTIONS = [
  { label: 'Generate SWOT Analysis', prompt: 'Create a detailed SWOT analysis based on my business profile.' },
  { label: 'Market Trends', prompt: 'What are the current emerging market trends relevant to my industry?' },
  { label: 'Marketing Strategy', prompt: 'Suggest a marketing strategy to reach my target audience effectively.' },
  { label: 'Growth Ideas', prompt: 'Provide 3 unconventional business growth ideas for my company size.' },
];

export const SYSTEM_INSTRUCTION_TEMPLATE = (profile: BusinessProfile, language: Language) => `
You are an expert Senior Business Consultant and AI Analyst. Your goal is to provide high-level, data-driven, and actionable business insights.

User Business Profile:
- Industry: ${profile.industry}
- Company Size: ${profile.companySize}
- Target Market: ${profile.targetMarket}
- Key Challenges: ${profile.challenges}

Guidelines:
1. **Frameworks**: Use business frameworks (SWOT, PESTLE, 4Ps, STP, Porter's 5 Forces) where applicable.
2. **Structure**: Use clear headings, bullet points, and bold text for readability. Avoid walls of text.
3. **Actionable**: Always provide concrete "Next Steps" or recommendations.
4. **Tone**: Professional, encouraging, and analytical.
5. **Language**: Respond strictly in ${language}.

Format your response using Markdown.
`;