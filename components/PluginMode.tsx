
import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Settings2, 
  MessageSquare,
  AlertTriangle,
  Radio,
  Power,
  Mic,
  Monitor,
  Layout,
  BookOpen,
  ClipboardList,
  CheckCircle2,
  ChevronRight,
  Activity // Added missing Activity icon import
} from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';
import { LiveMetrics, PluginSettings, MeetingItem } from '../types';
import { extractMeetingItems } from '../services/apiService';

const PluginMode: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [tab, setTab] = useState<'metrics' | 'prompter' | 'meeting'>('metrics');
  const [metrics, setMetrics] = useState<LiveMetrics>({
    clarity: 88,
    energy: 72,
    pacing: 'Optimal',
    emotion: 'Confident'
  });
  const [settings, setSettings] = useState<PluginSettings>({
    noiseReduction: true,
    autoTone: true,
    activePreset: 'Podcast',
    teleprompterEnabled: true
  });
  const [transcription, setTranscription] = useState<string>('');
  const [meetingItems, setMeetingItems] = useState<MeetingItem[]>([]);
  const [aiNotes, setAiNotes] = useState<string[]>([]);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);

  const togglePlugin = async () => {
    if (!isActive) {
      await startLiveSession();
      setIsActive(true);
    } else {
      stopLiveSession();
      setIsActive(false);
    }
  };

  // Manual encode function for raw bytes as per guidelines
  function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  const startLiveSession = async () => {
    try {
      // Updated GoogleGenAI initialization to use process.env.API_KEY directly
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = audioCtxRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioCtxRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              
              const pcmBlob: Blob = {
                // Use robust encoding for large audio chunks
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000'
              };
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioCtxRef.current!.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            if (msg.serverContent?.inputTranscription) {
              const text = msg.serverContent.inputTranscription.text;
              setTranscription(prev => prev + ' ' + text);
              processAgenticLogic(text);
            }
          },
          onerror: (e) => console.error('Live session error:', e),
          onclose: (e) => console.log('Live session closed:', e)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          systemInstruction: 'Live Assistant Mode: Monitor user speech for clarity, action items, and emotional energy.'
        }
      });
      sessionRef.current = sessionPromise;
    } catch (err) {
      console.error(err);
    }
  };

  const processAgenticLogic = async (text: string) => {
    if (text.length > 50 && (text.includes('will do') || text.includes('send'))) {
      const items = await extractMeetingItems(text);
      const withIds = items.map((item, i) => ({ ...item, id: (item as any).id || `mi_${Date.now()}_${i}` }));
      setMeetingItems(prev => [...withIds, ...prev].slice(0, 10));
    }
    
    if (text.toLowerCase().includes('hurry') || text.length > 20) {
      setMetrics(prev => ({ ...prev, pacing: Math.random() > 0.5 ? 'Fast' : 'Optimal' }));
    }
  };

  const stopLiveSession = () => {
    if (audioCtxRef.current) audioCtxRef.current.close();
    setIsActive(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center bg-slate-900/40 p-6 rounded-3xl border border-white/5">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-xl ${isActive ? 'bg-indigo-600 shadow-indigo-500/20' : 'bg-slate-800'}`}>
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Presenter Assistant</h2>
            <div className="flex items-center gap-4 mt-1">
               <div className="flex items-center gap-2 text-xs text-slate-500">
                  <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                  {isActive ? 'Live Processing' : 'Standby'}
               </div>
               <span className="text-slate-800">|</span>
               <span className="text-xs text-indigo-400 font-bold uppercase tracking-widest">{settings.activePreset} Mode</span>
            </div>
          </div>
        </div>

        <button 
          onClick={togglePlugin}
          className={`flex items-center gap-3 px-8 py-3 rounded-2xl font-bold transition-all ${
            isActive ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-white text-slate-900 shadow-lg'
          }`}
        >
          {isActive ? 'Deactivate Plugin' : 'Start Performance'}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          {[
            { id: 'metrics', label: 'Live Metrics', icon: Activity },
            { id: 'prompter', label: 'Teleprompter', icon: BookOpen },
            { id: 'meeting', label: 'Meeting Recap', icon: ClipboardList },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                tab === item.id ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span className="font-bold text-sm">{item.label}</span>
              </div>
              {tab === item.id && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
          
          <div className="mt-8 p-6 glass rounded-2xl border-white/5">
             <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Enhancement Chain</h4>
             <div className="space-y-3">
               <div className="flex items-center justify-between text-xs">
                 <span className="text-slate-400">Noise Removal</span>
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
               </div>
               <div className="flex items-center justify-between text-xs">
                 <span className="text-slate-400">Lip Sync Layer</span>
                 <div className="w-2 h-2 rounded-full bg-slate-800" />
               </div>
               <div className="flex items-center justify-between text-xs">
                 <span className="text-slate-400">Style Matcher</span>
                 <div className="w-2 h-2 rounded-full bg-emerald-500" />
               </div>
             </div>
          </div>
        </div>

        {/* Main Console */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass rounded-3xl border-white/5 p-8 min-h-[450px]">
            {tab === 'metrics' && (
              <div className="space-y-10 animate-in fade-in duration-500">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Clarity', val: metrics.clarity, color: 'text-indigo-400' },
                    { label: 'Energy', val: metrics.energy, color: 'text-orange-400' },
                    { label: 'Consistency', val: 94, color: 'text-emerald-400' },
                    { label: 'Pacing', val: metrics.pacing, color: 'text-pink-400', text: true }
                  ].map((m, i) => (
                    <div key={i} className="p-6 bg-slate-900/50 rounded-2xl border border-white/5 flex flex-col items-center gap-2">
                       <span className="text-[10px] font-bold text-slate-500 uppercase">{m.label}</span>
                       <span className={`text-2xl font-bold ${m.color}`}>{m.text ? m.val : `${m.val}%`}</span>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Spectral Analysis</h4>
                  <div className="h-40 bg-slate-950/50 rounded-2xl border border-white/5 flex items-end gap-1 px-8 pb-4">
                    {[...Array(50)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`flex-1 rounded-full transition-all duration-100 ${isActive ? 'bg-indigo-500/40' : 'bg-slate-900'}`}
                        style={{ height: isActive ? `${Math.max(10, Math.random() * 90)}%` : '4px' }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'prompter' && (
              <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
                <div className="p-8 bg-slate-950/80 rounded-2xl border-2 border-indigo-500/20">
                  <p className="text-2xl font-medium leading-relaxed text-slate-300">
                    The key to a great presentation is <span className="text-indigo-400 bg-indigo-400/10 px-1 rounded font-bold underline decoration-indigo-500/50 underline-offset-4">consistency</span> and energy. 
                    When you speak about the <span className="text-orange-400 bg-orange-400/10 px-1 rounded font-bold italic">impact</span> of your work, 
                    ensure your pacing remains steady and deliberate.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/5 text-xs text-slate-500">Auto-Highlighting: Enabled</div>
                  <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/5 text-xs text-slate-500">Reading Speed: 145 wpm</div>
                </div>
              </div>
            )}

            {tab === 'meeting' && (
              <div className="space-y-6 animate-in slide-in-from-right duration-500">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase">Live Meeting Recap</h4>
                  <button className="text-indigo-400 text-xs font-bold hover:underline">Copy Actions</button>
                </div>
                <div className="grid gap-4">
                  {meetingItems.length > 0 ? meetingItems.map((item, i) => (
                    <div key={i} className="p-4 bg-slate-900/50 rounded-2xl border border-white/5 flex items-start gap-4">
                      <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${item.type === 'Action Item' ? 'bg-orange-500' : 'bg-emerald-500'}`} />
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">{item.type}</span>
                        <p className="text-sm text-slate-300">{item.content}</p>
                      </div>
                    </div>
                  )) : (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-600 gap-4">
                      <ClipboardList className="w-12 h-12 opacity-20" />
                      <p className="text-sm">Speak about tasks or decisions to populate this list.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-900/30 rounded-3xl border border-white/5 font-mono text-sm relative overflow-hidden">
             <div className="flex items-center gap-2 text-indigo-400 mb-2 relative z-10">
               <MessageSquare className="w-4 h-4" />
               <span className="font-bold">REAL-TIME INTELLIGIBILITY FEEDBACK</span>
             </div>
             <p className="text-slate-400 italic relative z-10">
               {transcription ? `"${transcription.slice(-150)}..."` : 'Waiting for voice signal...'}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PluginMode;
