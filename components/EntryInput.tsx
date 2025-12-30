import React, { useState } from 'react';
import { PenTool, Command, Cpu } from 'lucide-react';

interface EntryInputProps {
  onGenerate: (topic: string) => void;
  loading: boolean;
}

export const EntryInput: React.FC<EntryInputProps> = ({ onGenerate, loading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onGenerate(input);
    }
  };

  const suggestions = [
    "Repairing a mechanical watch mechanism",
    "Brewing a complex chemical coffee blend",
    "Pruning a bonsai tree with precision",
    "Assembling a vintage camera lens"
  ];

  return (
    <div className="w-full max-w-2xl mx-auto px-6 animate-fade-in">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
          <Cpu className="w-8 h-8 text-slate-700" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4 tracking-wide">
          INITIATE SEQUENCE
        </h2>
        <p className="text-slate-500 text-lg font-serif italic">
          "The internal struggle began, but the Archive's command was absolute..."
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-slate-200 to-slate-300 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative bg-white rounded-xl border border-slate-200 p-2 flex items-center shadow-xl">
          <PenTool className="w-6 h-6 text-slate-400 ml-4" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Describe the memory sequence to archive..."
            className="w-full bg-transparent border-none text-slate-900 px-4 py-4 focus:ring-0 text-lg placeholder-slate-400 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`
              mr-2 px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all
              ${loading 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-slate-800 hover:bg-slate-700 text-white shadow-lg hover:shadow-slate-400/20'}
            `}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></span>
              </span>
            ) : (
              'Transcribe'
            )}
          </button>
        </div>
      </form>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.5s_ease-out_0.5s_forwards]">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => setInput(suggestion)}
            className="text-left p-4 rounded-lg bg-white border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-all group shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-sm font-mono group-hover:text-slate-900 transition-colors">
                {suggestion}
              </span>
              <Command className="w-3 h-3 text-slate-300 group-hover:text-slate-500" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};