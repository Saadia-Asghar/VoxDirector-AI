
import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, CheckCircle, Volume2, AlertCircle, RefreshCw } from 'lucide-react';
import { DEFAULT_PROMPTS } from '../constants';
import { RecordingPrompt } from '../types';

interface CaptureStepProps {
  onComplete: (prompts: RecordingPrompt[]) => void;
}

const CaptureStep: React.FC<CaptureStepProps> = ({ onComplete }) => {
  const [prompts, setPrompts] = useState<RecordingPrompt[]>(DEFAULT_PROMPTS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [audioStream, setAudioStream] = useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [volume, setVolume] = useState(0);
  
  const currentPrompt = prompts[currentIdx];
  const allDone = prompts.every(p => p.recorded);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setAudioStream(stream);
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const updated = [...prompts];
        updated[currentIdx] = { ...updated[currentIdx], recorded: true, audioBlob: blob };
        setPrompts(updated);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);

      // Simple visualizer
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      
      const updateVolume = () => {
        if (!recorder || recorder.state === 'inactive') return;
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setVolume(avg);
        requestAnimationFrame(updateVolume);
      };
      updateVolume();
    } catch (err) {
      console.error("Error accessing mic:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      audioStream?.getTracks().forEach(t => t.stop());
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold mb-2">Voice Capture</h2>
          <p className="text-slate-400">Record these samples to build your high-fidelity AI voice model.</p>
        </div>
        <div className="text-slate-500 font-mono text-sm">
          {prompts.filter(p => p.recorded).length} / {prompts.length} Complete
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-3xl p-10 min-h-[400px] flex flex-col justify-between border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
               <div 
                 className="h-full bg-indigo-500 transition-all duration-500" 
                 style={{ width: `${((currentIdx + 1) / prompts.length) * 100}%` }}
               />
            </div>
            
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold tracking-widest uppercase">
                {currentPrompt.category} • {currentPrompt.label}
              </span>
              <h3 className="text-2xl font-semibold leading-relaxed">
                "{currentPrompt.text}"
              </h3>
            </div>

            <div className="flex flex-col items-center gap-6">
              {/* Visualizer */}
              <div className="flex items-end gap-1 h-12">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-indigo-500 rounded-full transition-all duration-75"
                    style={{ height: isRecording ? `${Math.max(4, volume * (Math.random() + 0.5))}px` : '4px' }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-4">
                {!isRecording ? (
                  <button 
                    onClick={startRecording}
                    className="w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/40 transition-transform active:scale-95 group"
                  >
                    <Mic className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                  </button>
                ) : (
                  <button 
                    onClick={stopRecording}
                    className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/40 transition-transform active:scale-95 animate-pulse"
                  >
                    <Square className="w-8 h-8 text-white fill-current" />
                  </button>
                )}
              </div>
              
              <p className="text-sm text-slate-500 italic">
                {isRecording ? "Recording active. Speak clearly..." : "Click to start recording"}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button 
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => prev - 1)}
              className="px-6 py-2 rounded-xl border border-white/5 hover:bg-white/5 disabled:opacity-20"
            >
              Previous
            </button>
            {allDone ? (
              <button 
                onClick={() => onComplete(prompts)}
                className="px-8 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold flex items-center gap-2 shadow-lg shadow-green-500/20"
              >
                Build My Voice <CheckCircle className="w-5 h-5" />
              </button>
            ) : (
              <button 
                disabled={!currentPrompt.recorded}
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="px-8 py-3 rounded-xl bg-white text-slate-900 font-bold disabled:opacity-50"
              >
                Next Sample
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 glass rounded-2xl border-white/5">
            <h4 className="text-sm font-semibold mb-4 text-slate-400">Capture Checklist</h4>
            <div className="space-y-3">
              {prompts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3 text-sm">
                  {p.recorded ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-600" />
                  )}
                  <span className={p.recorded ? "text-slate-300" : "text-slate-500"}>{p.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-bold text-amber-500">Pro Tip</p>
                <p className="text-slate-400">Minimize background noise and keep a consistent distance from your microphone for the best results.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptureStep;
