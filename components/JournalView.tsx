import React, { useState } from 'react';
import { JournalEntryData } from '../types';
import { RefreshCcw, Save, Share2, Image as ImageIcon, Wand2, Loader2, Download } from 'lucide-react';
import { generateMemoryImage, editMemoryImage } from '../services/geminiService';

interface JournalViewProps {
  data: JournalEntryData;
  onReset: () => void;
  apiKey: string;
}

export const JournalView: React.FC<JournalViewProps> = ({ data, onReset, apiKey }) => {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const img = await generateMemoryImage(apiKey, data.sensoryArchive);
      setImageBase64(img);
    } catch (err) {
      setError("Failed to synthesize visual data.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPrompt.trim() || !imageBase64) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const img = await editMemoryImage(apiKey, imageBase64, editPrompt);
      setImageBase64(img);
      setEditPrompt('');
    } catch (err) {
      setError("Failed to modify visual data.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-full animate-fade-in flex flex-col items-center pb-12">
      
      {/* Title Bar */}
      <div className="w-full max-w-6xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <h2 className="text-2xl font-display text-slate-900 mb-1">{data.topic}</h2>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span>SEQ_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            <span>|</span>
            <span>{new Date(data.timestamp).toLocaleString()}</span>
          </div>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded text-xs text-slate-600 hover:text-slate-900 hover:border-slate-400 transition-all uppercase tracking-wider shadow-sm"
          >
            <RefreshCcw className="w-3 h-3" />
            New Sequence
          </button>
        </div>
      </div>

      {/* Split Pane Container */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 lg:divide-x divide-slate-200 min-h-[400px] border-t border-b border-slate-200 mb-8 bg-white shadow-sm overflow-hidden rounded-lg">
        
        {/* Grounding Voice - Left/Top (Warm Parchment) */}
        <section className="relative p-6 sm:p-10 bg-[#fffdf5]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent"></div>
          
          <div className="flex items-center gap-3 mb-8 opacity-80">
             <div className="w-2 h-2 rounded-full bg-amber-600"></div>
             <h3 className="uppercase tracking-widest text-xs font-serif font-bold text-amber-800/70">Grounding Protocol</h3>
          </div>

          <div className="prose prose-slate prose-lg max-w-none">
            <p className="font-serif text-slate-700 leading-relaxed italic whitespace-pre-line">
              {data.groundingVoice}
            </p>
          </div>
          
           <div className="absolute bottom-6 right-6 opacity-5 rotate-12">
             <span className="font-display text-6xl text-slate-900">I.</span>
           </div>
        </section>

        {/* Sensory Archive - Right/Bottom (Blueprint White) */}
        <section className="relative p-6 sm:p-10 bg-slate-50 overflow-hidden group">
          {/* Subtle Grid Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(#0369a1_1px,transparent_1px),linear-gradient(90deg,#0369a1_1px,transparent_1px)] bg-[size:20px_20px] z-10"></div>
          
          <div className="flex items-center justify-between mb-8 relative z-20">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-600 animate-pulse"></div>
                <h3 className="uppercase tracking-widest text-xs font-mono font-bold text-blue-800/70">Sensory Archive</h3>
             </div>
             <span className="text-[10px] font-mono text-blue-900 border border-blue-200 bg-blue-50 px-2 py-1 rounded">
               REC_MODE: ACTIVE
             </span>
          </div>

          <div className="font-mono text-sm sm:text-base text-slate-800 leading-relaxed max-w-none whitespace-pre-wrap relative z-20">
             <span className="block mb-4 text-slate-400 text-xs border-b border-slate-200 pb-2">
               {`> INITIALIZING SEQUENCE PLAYBACK...`}
               <br/>
               {`> QUANTITATIVE ANALYSIS: ENABLED`}
             </span>
             {data.sensoryArchive}
             <span className="inline-block w-2 h-4 bg-blue-600 ml-1 animate-cursor-blink align-middle"></span>
          </div>

          {/* Decorative Technical Elements */}
          <div className="absolute top-1/2 right-4 w-1 h-24 bg-slate-200 rounded hidden lg:block"></div>
          <div className="absolute bottom-4 left-6 text-[10px] text-slate-400 font-mono hidden sm:block">
            MEM_ADDR: 0x7F4A9C
          </div>
        </section>

      </div>

      {/* Visual Archive Section */}
      <div className="w-full max-w-3xl px-4 mb-12 animate-fade-in delay-200">
        <div className="border border-slate-200 bg-white rounded-lg overflow-hidden relative shadow-md">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-200 to-blue-200 opacity-50"></div>
          
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <div className="flex items-center gap-2">
               <ImageIcon className="w-4 h-4 text-slate-400" />
               <h3 className="font-display text-sm text-slate-600 tracking-wider">VISUAL SYNTHESIS</h3>
             </div>
             {imageBase64 && (
               <a 
                 href={`data:image/png;base64,${imageBase64}`} 
                 download={`visual_memory_${Date.now()}.png`}
                 className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 font-bold"
               >
                 <Download className="w-3 h-3" /> SAVE
               </a>
             )}
          </div>

          <div className="p-8 flex flex-col items-center justify-center min-h-[300px] relative bg-slate-50/30">
            {!imageBase64 ? (
              <div className="text-center">
                 <p className="text-slate-500 font-mono text-sm mb-6 max-w-md">
                   Visual data fragmented. Synthesize reconstruction from sensory logs?
                 </p>
                 <button
                   onClick={handleGenerateImage}
                   disabled={isGenerating}
                   className="group relative inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded transition-all shadow-sm"
                 >
                    {isGenerating ? <Loader2 className="w-4 h-4 animate-spin text-blue-600" /> : <Wand2 className="w-4 h-4 text-blue-600" />}
                    <span className="font-mono text-xs uppercase tracking-widest font-bold">
                      {isGenerating ? 'Synthesizing...' : 'Initialize Visual Synthesis'}
                    </span>
                 </button>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center gap-6">
                 <div className="relative group w-full max-w-lg shadow-xl shadow-slate-200/50">
                   {isGenerating && (
                      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center">
                         <div className="text-slate-800 font-mono text-xs animate-pulse flex items-center gap-2">
                           <Loader2 className="w-3 h-3 animate-spin" /> PROCESSING VISUAL DATA...
                         </div>
                      </div>
                   )}
                   <img 
                     src={`data:image/png;base64,${imageBase64}`} 
                     alt="Generated Memory" 
                     className="w-full rounded border border-slate-200 shadow-inner"
                   />
                 </div>

                 {/* Edit Input */}
                 <form onSubmit={handleEditImage} className="w-full max-w-lg flex gap-2">
                    <input
                      type="text"
                      value={editPrompt}
                      onChange={(e) => setEditPrompt(e.target.value)}
                      placeholder="Modify visual record (e.g. 'Add sepia tone', 'More detail')..."
                      disabled={isGenerating}
                      className="flex-1 bg-white border border-slate-200 rounded px-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-slate-400 focus:ring-1 focus:ring-slate-100 outline-none font-mono shadow-sm"
                    />
                    <button
                      type="submit"
                      disabled={isGenerating || !editPrompt.trim()}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
                    >
                      <Wand2 className="w-4 h-4" />
                    </button>
                 </form>
              </div>
            )}
            
            {error && (
              <div className="mt-4 text-xs text-red-600 font-mono bg-red-50 px-3 py-1 rounded border border-red-100">
                ERROR: {error}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
         <p className="text-xs text-slate-400 font-mono">
           END OF RECORDING // SESSION TERMINATED
         </p>
      </div>
    </div>
  );
};