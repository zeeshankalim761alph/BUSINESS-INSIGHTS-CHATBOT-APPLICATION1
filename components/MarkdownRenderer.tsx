import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

// A simple parser to handle bolding, headers, and lists without heavy libraries.
// For a production app, react-markdown is preferred, but this keeps the response self-contained.
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  if (!content) return null;

  const lines = content.split('\n');
  
  return (
    <div className="text-sm leading-relaxed space-y-2">
      {lines.map((line, index) => {
        // Headers (### or ## or #)
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-bold text-slate-800 mt-4 mb-2">{formatText(line.replace('### ', ''))}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-bold text-slate-900 mt-5 mb-3">{formatText(line.replace('## ', ''))}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-bold text-slate-900 mt-6 mb-4">{formatText(line.replace('# ', ''))}</h1>;
        }

        // Bullet points
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={index} className="flex items-start ml-2">
              <span className="mr-2 text-slate-400">•</span>
              <span>{formatText(line.replace(/^[-*]\s/, ''))}</span>
            </div>
          );
        }

        // Numbered lists
        if (/^\d+\.\s/.test(line.trim())) {
           return (
            <div key={index} className="flex items-start ml-2">
               <span className="mr-2 text-slate-500 font-medium">{line.split('.')[0]}.</span>
               <span>{formatText(line.replace(/^\d+\.\s/, ''))}</span>
            </div>
           );
        }

        // Horizontal Rule
        if (line.trim() === '---') {
            return <hr key={index} className="my-4 border-slate-200" />;
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }

        // Regular paragraph
        return <p key={index} className="text-slate-700">{formatText(line)}</p>;
      })}
    </div>
  );
};

// Helper to handle **bold** and *italic*
const formatText = (text: string): React.ReactNode[] => {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
  
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="bg-slate-100 px-1 py-0.5 rounded text-xs font-mono text-pink-600">{part.slice(1, -1)}</code>;
    }
    return part;
  });
};