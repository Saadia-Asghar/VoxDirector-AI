
import React, { useState } from 'react';
import { 
  Plus, 
  Play, 
  Trash2, 
  Download, 
  Globe, 
  Sparkles, 
  Layers,
  Wand2,
  Volume2,
  Loader2,
  History,
  Check,
  Languages
} from 'lucide-react';
import { ScriptSection, VoiceProfile, AudioTake } from '../types';
import { EMOTIONS, LANGUAGES } from '../constants';
import { generateVoiceAudio, suggestVoiceDirection, translateScript } from '../services/geminiService';

interface StudioProps {
  profile: VoiceProfile;
}

const Studio: React.FC<StudioProps> = ({ profile }) => {
  const [sections, setSections] = useState<ScriptSection[]>([
    { 
      id: '1', 
      text: 'Welcome to the future of voice production. This is Take 1.', 
      emotion: 'Professional', 
      speed: 1.0, 
      pitch: 1.0, 
      takes: [], 
      activeTakeIndex: -1 
    }
  ]);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState<string | null>(null);
  const [directorNote, setDirectorNote] = useState<string>('');

  const addSection = () => {
    const newSection: ScriptSection = {
      id: Math.random().toString(36).substr(2, 9),
      text: '',
      emotion: 'Neutral',
      speed: 1.0,
      pitch: 1.0,
      takes: [],
      activeTakeIndex: -1
    };
    setSections([...sections, newSection]);
  };

  const updateSection = (id: string, updates: Partial<ScriptSection>) => {
    setSections(sections.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleGenerateTake = async (section: ScriptSection) => {
    if (!section.text.trim()) return;
    setIsGenerating(section.id);
    try {
      const base64Audio = await generateVoiceAudio(section.text, section.emotion);
      if (base64Audio) {
        const newTake: AudioTake = {
          id: Math.random().toString(36).substr(2, 6),
          style: section.emotion,
          audioUrl: `data:audio/pcm;base64,${base64Audio}`,
          timestamp: Date.now()
        };
        const updatedTakes = [...section.takes, newTake];
        updateSection(section.id, { 
          takes: updatedTakes, 
          activeTakeIndex: updatedTakes.length - 1 
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleTranslate = async (section: ScriptSection, lang: string) => {
    setIsTranslating(section.id);
    try {
      const translated = await translateScript(section.text, lang);
      updateSection(section.id, { text: translated });
    } finally {
      setIsTranslating(null);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-indigo-500" />
            Creator Studio Pro
          </h2>
          <p className="text-slate-400">Multi-version batch production for {profile.name}.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-white/5 hover:bg-slate-800 text-sm font-medium">
            <Languages className="w-4 h-4" />
            Batch Translate
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20">
            <Download className="w-4 h-4" />
            Export All Takes
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {sections.map((section, index) => (
            <div key={section.id} className="glass rounded-3xl border-white/5 overflow-hidden group transition-all hover:border-indigo-500/20">
              <div className="p-3 bg-white/5 flex items-center justify-between px-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Section {index + 1}</span>
                  <div className="flex items-center gap-1 bg-slate-950/50 rounded-lg p-1">
                    {section.takes.map((take, tIdx) => (
                      <button
                        key={take.id}
                        onClick={() => updateSection(section.id, { activeTakeIndex: tIdx })}
                        className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold transition-all ${
                          section.activeTakeIndex === tIdx ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        T{tIdx + 1}
                      </button>
                    ))}
                    <button 
                      onClick={() => handleGenerateTake(section)}
                      className="w-7 h-7 rounded-md flex items-center justify-center text-indigo-400 hover:bg-indigo-400/10"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-2">
                     <select 
                       disabled={isTranslating === section.id}
                       onChange={(e) => handleTranslate(section, e.target.value)}
                       className="bg-transparent text-[10px] uppercase font-bold text-slate-400 border-none focus:ring-0 cursor-pointer"
                     >
                        <option value="">Translate</option>
                        {LANGUAGES.map(l => <option key={l.code} value={l.name}>{l.name}</option>)}
                     </select>
                   </div>
                   <button 
                    onClick={() => updateSection(section.id, { text: '' })}
                    className="p-1.5 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-8">
                <textarea
                  value={section.text}
                  onChange={(e) => updateSection(section.id, { text: e.target.value })}
                  placeholder="Script goes here..."
                  className="w-full bg-transparent border-none focus:ring-0 text-xl leading-relaxed placeholder:text-slate-700 resize-none min-h-[120px]"
                />
                
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/5 pt-6">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-4 h-4 text-slate-500" />
                    <div className="flex items-center gap-2 bg-slate-900 rounded-xl p-1 px-3">
                      {EMOTIONS.slice(0, 3).map(emo => (
                        <button
                          key={emo}
                          onClick={() => updateSection(section.id, { emotion: emo })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            section.emotion === emo ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'
                          }`}
                        >
                          {emo}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-6 ml-auto">
                    {section.activeTakeIndex >= 0 && (
                      <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold animate-pulse">
                         <History className="w-3.5 h-3.5" />
                         Take {section.activeTakeIndex + 1} Active
                      </div>
                    )}
                    <button
                      disabled={isGenerating === section.id || !section.text}
                      onClick={() => handleGenerateTake(section)}
                      className="px-8 py-3 rounded-2xl bg-white text-slate-900 font-bold hover:shadow-xl hover:shadow-white/5 disabled:opacity-50 transition-all flex items-center gap-2"
                    >
                      {isGenerating === section.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                      {section.takes.length > 0 ? "Generate New Take" : "Render Audio"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={addSection}
            className="w-full py-10 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-3 text-slate-500 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center">
              <Plus className="w-6 h-6" />
            </div>
            <span className="font-semibold">Append Script Segment</span>
          </button>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 border-white/5 bg-indigo-600/5">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-indigo-400" />
              Production Insights
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-950/50 rounded-2xl border border-indigo-500/10 text-xs leading-relaxed text-slate-400">
                AI suggests using <span className="text-indigo-400">"Dramatic"</span> tone for Section 1 to emphasize the introduction.
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-slate-900 rounded-xl text-center">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Consistency</p>
                  <p className="text-lg font-bold text-emerald-500">98%</p>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl text-center">
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Clarity</p>
                  <p className="text-lg font-bold text-indigo-400">High</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border-white/5">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-500" />
              Batch Queue
            </h3>
            <div className="space-y-3">
               {sections.map((s, i) => (
                 <div key={s.id} className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Segment {i+1}</span>
                    <span className="text-slate-300 font-bold">{s.takes.length} Takes</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Studio;
