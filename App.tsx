import React, { useState } from 'react';
import { Settings, PenTool, BookOpen, Key, AlertTriangle } from 'lucide-react';
import { JournalView } from './components/JournalView';
import { EntryInput } from './components/EntryInput';
import { generateJournalEntry } from './services/geminiService';
import { JournalEntryData } from './types';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>(process.env.API_KEY || '');
  const [showKeyInput, setShowKeyInput] = useState<boolean>(!process.env.API_KEY);
  const [journalData, setJournalData] = useState<JournalEntryData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleApiKeySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const key = formData.get('apiKey') as string;
    if (key) {
      setApiKey(key);
      setShowKeyInput(false);
    }
  };

  const handleGenerate = async (topic: string) => {
    if (!apiKey) {
      setShowKeyInput(true);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await generateJournalEntry(apiKey, topic);
      setJournalData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate journal entry.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setJournalData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 selection:bg-blue-100">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
            <div className="w-8 h-8 bg-gradient-to-tr from-slate-100 to-white rounded-sm flex items-center justify-center border border-slate-300 shadow-sm">
              <span className="font-display font-bold text-lg text-slate-800">E</span>
            </div>
            <h1 className="font-display text-xl tracking-widest text-slate-900 hidden sm:block">
              ECHOES OF PERCEPTION
            </h1>
          </div>
          
          <button
            onClick={() => setShowKeyInput(true)}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors duration-200"
            title="API Key Settings"
          >
            <Settings className="w-5 h-5 text-slate-500 hover:text-slate-900" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20 px-4 sm:px-6 relative overflow-hidden bg-slate-50">
        {/* API Key Modal */}
        {showKeyInput && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="bg-white border border-slate-200 rounded-xl p-8 max-w-md w-full shadow-2xl">
              <div className="flex items-center gap-3 mb-6 text-primary-accent">
                <Key className="w-6 h-6" />
                <h2 className="text-xl font-bold font-display">Access Required</h2>
              </div>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                To access the Sensory Archive and Grounding protocols, a valid Gemini API key is required. 
                The key is used locally and never stored persistently.
              </p>
              <form onSubmit={handleApiKeySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-bold">API Key</label>
                  <input
                    name="apiKey"
                    type="password"
                    defaultValue={apiKey}
                    placeholder="AIza..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-slate-400/50 focus:border-slate-400 outline-none transition-all font-mono text-sm"
                  />
                </div>
                <div className="flex justify-end gap-3">
                   {apiKey && (
                     <button 
                       type="button"
                       onClick={() => setShowKeyInput(false)}
                       className="px-4 py-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
                     >
                       Cancel
                     </button>
                   )}
                  <button
                    type="submit"
                    className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-bold tracking-wide transition-all shadow-lg shadow-slate-900/10"
                  >
                    Authenticate
                  </button>
                </div>
              </form>
              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                 <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:text-blue-500 underline">
                   Get your API Key here
                 </a>
              </div>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="fixed bottom-6 right-6 z-50 animate-fade-in max-w-md">
            <div className="bg-white border-l-4 border-red-500 text-slate-800 p-4 rounded shadow-2xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-500" />
              <div>
                <h3 className="font-bold text-sm mb-1 text-red-700">System Error</h3>
                <p className="text-xs text-slate-600">{error}</p>
                <button onClick={() => setError(null)} className="mt-2 text-xs underline text-red-600 hover:text-red-500">Dismiss</button>
              </div>
            </div>
          </div>
        )}

        {/* View Switching */}
        <div className="max-w-7xl mx-auto h-full min-h-[85vh] flex flex-col justify-center">
          {!journalData ? (
            <EntryInput onGenerate={handleGenerate} loading={loading} />
          ) : (
            <JournalView data={journalData} onReset={handleReset} apiKey={apiKey} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;