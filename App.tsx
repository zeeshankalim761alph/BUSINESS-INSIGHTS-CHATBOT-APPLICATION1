import React, { useState, useRef, useEffect } from 'react';
import { generateBusinessInsight } from './services/gemini';
import { Message, Role, BusinessProfile, Language, AppState } from './types';
import { INITIAL_PROFILE, QUICK_ACTIONS } from './constants';
import { Sidebar } from './components/Sidebar';
import { OnboardingModal } from './components/OnboardingModal';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { Send, Menu, Bot, User, Sparkles } from 'lucide-react';

export default function App() {
  // State Initialization
  const [state, setState] = useState<AppState>(() => {
    // Load from local storage if available
    const saved = localStorage.getItem('bizInsightState');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      hasOnboarded: false,
      profile: INITIAL_PROFILE,
      messages: [{
        id: 'welcome',
        role: Role.MODEL,
        content: "Hello! I'm your AI Business Consultant. Once you set up your profile, I can help you with market trends, SWOT analysis, and strategic growth ideas tailored to your specific business.",
        timestamp: Date.now()
      }],
      language: Language.ENGLISH,
      isLoading: false
    };
  });

  const [input, setInput] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(!state.hasOnboarded);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Persist state
  useEffect(() => {
    localStorage.setItem('bizInsightState', JSON.stringify(state));
  }, [state]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages, state.isLoading]);

  // Handle message sending
  const handleSend = async (content: string = input) => {
    if (!content.trim() || state.isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: content,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isLoading: true
    }));
    setInput('');

    try {
      const responseText = await generateBusinessInsight(
        [...state.messages, userMsg],
        state.profile,
        state.language
      );

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        content: responseText,
        timestamp: Date.now()
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, botMsg],
        isLoading: false
      }));

    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: Role.MODEL,
        content: "Sorry, I encountered an issue. Please check your connection and try again.",
        timestamp: Date.now()
      };
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, errorMsg],
        isLoading: false
      }));
    }
  };

  const handleProfileSave = (newProfile: BusinessProfile) => {
    setState(prev => ({
      ...prev,
      profile: newProfile,
      hasOnboarded: true,
      // Add a system message confirming context update
      messages: [...prev.messages, {
        id: Date.now().toString(),
        role: Role.MODEL,
        content: `Great! I've updated your context. I'm now optimized for a **${newProfile.companySize}** in the **${newProfile.industry}** industry targeting **${newProfile.targetMarket}**. How can I assist you today?`,
        timestamp: Date.now()
      }]
    }));
    setShowProfileModal(false);
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear the chat history?')) {
        setState(prev => ({
            ...prev,
            messages: [{
                id: Date.now().toString(),
                role: Role.MODEL,
                content: "Chat history cleared. Ready for new insights!",
                timestamp: Date.now()
            }]
        }));
    }
  };

  const handleDownload = () => {
    const text = state.messages.map(m => `[${m.role.toUpperCase()}]: ${m.content}`).join('\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biz-insight-chat-${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - responsive visibility */}
      <div className={`fixed inset-y-0 left-0 z-30 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar 
          profile={state.profile}
          language={state.language}
          setLanguage={(l) => setState(prev => ({ ...prev, language: l }))}
          onClearHistory={handleClearHistory}
          onDownloadHistory={handleDownload}
          onEditProfile={() => setShowProfileModal(true)}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <div className="bg-white h-16 border-b border-slate-200 flex items-center px-4 justify-between md:justify-end shadow-sm z-10">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="hidden md:flex items-center text-sm text-slate-500 gap-2">
            <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            AI Consultant Online
          </div>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar bg-slate-50/50">
          {state.messages.map((msg) => (
            <div 
                key={msg.id} 
                className={`flex gap-4 max-w-4xl mx-auto ${msg.role === Role.USER ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === Role.MODEL ? 'bg-blue-600' : 'bg-slate-700'}`}>
                {msg.role === Role.MODEL ? <Bot className="w-6 h-6 text-white" /> : <User className="w-6 h-6 text-white" />}
              </div>
              
              <div className={`flex flex-col max-w-[85%] md:max-w-[75%] ${msg.role === Role.USER ? 'items-end' : 'items-start'}`}>
                <div className={`px-5 py-4 rounded-2xl shadow-sm text-sm ${
                    msg.role === Role.USER 
                    ? 'bg-slate-800 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                }`}>
                  {msg.role === Role.MODEL ? (
                    <MarkdownRenderer content={msg.content} />
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  )}
                </div>
                <span className="text-xs text-slate-400 mt-1 px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
            </div>
          ))}

          {state.isLoading && (
            <div className="flex gap-4 max-w-4xl mx-auto">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                    <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="bg-white border border-slate-100 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    <span className="text-xs text-slate-500 font-medium ml-2">Analyzing data...</span>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-slate-200 p-4 md:p-6 shadow-lg z-20">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Quick Actions */}
            {state.messages.length < 5 && !state.isLoading && (
                 <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {QUICK_ACTIONS.map((action, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSend(action.prompt)}
                            className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-medium text-slate-600 hover:text-blue-600 rounded-full transition-colors"
                        >
                            <Sparkles className="w-3 h-3" />
                            {action.label}
                        </button>
                    ))}
                 </div>
            )}

            <div className="relative flex items-end gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if(e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder={state.hasOnboarded ? "Ask about market trends, strategy, or growth..." : "Please complete your profile first..."}
                    className="w-full bg-transparent border-none focus:ring-0 p-2 min-h-[48px] max-h-32 resize-none text-slate-800 placeholder-slate-400 text-sm"
                    disabled={state.isLoading || !state.hasOnboarded}
                />
                <button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || state.isLoading}
                    className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-0.5 shadow-md shadow-blue-600/20"
                >
                    <Send className="w-5 h-5" />
                </button>
            </div>
            
            <div className="text-center text-xs text-slate-400">
                AI Business Consultant can make mistakes. Verify critical data.
            </div>
          </div>
        </div>
      </div>

      <OnboardingModal 
        isOpen={showProfileModal} 
        initialProfile={state.profile} 
        onSave={handleProfileSave} 
      />
    </div>
  );
}