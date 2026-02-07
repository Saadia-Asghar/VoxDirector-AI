
import React, { useState, useEffect } from 'react';
import { AppView, VoiceProfile, RecordingPrompt } from './types';
import Layout from './components/Layout';
import CaptureStep from './components/CaptureStep';
import Studio from './components/Studio';
import PluginMode from './components/PluginMode';
import { analyzeVoice, hasBackend, apiCreateProfile, apiGetProfile } from './services/apiService';
import { 
  ShieldCheck, 
  Mic2, 
  ChevronRight, 
  AudioWaveform, 
  BarChart3, 
  BrainCircuit, 
  CheckCircle2,
  Lock,
  Loader2,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.ONBOARDING);
  const [voiceProfile, setVoiceProfile] = useState<VoiceProfile | null>(null);
  const [isBuilding, setIsBuilding] = useState(false);

  // Load profile from backend or local storage
  useEffect(() => {
    const loadProfile = async () => {
      if (hasBackend()) {
        const profileId = localStorage.getItem('voxstream_profile_id');
        if (profileId) {
          const profile = await apiGetProfile(profileId);
          if (profile) {
            setVoiceProfile(profile);
            if (view === AppView.ONBOARDING) setView(AppView.STUDIO);
            return;
          }
        }
      }
      const saved = localStorage.getItem('voxstream_profile');
      if (saved) {
        setVoiceProfile(JSON.parse(saved));
        if (view === AppView.ONBOARDING) setView(AppView.STUDIO);
      }
    };
    loadProfile();
  }, []);

  const handleCaptureComplete = async (prompts: RecordingPrompt[]) => {
    setIsBuilding(true);
    setView(AppView.ANALYSIS);
    
    // Convert prompt data to text for analysis
    const dataString = prompts.map(p => `${p.label}: ${p.text}`).join('\n');
    
    try {
      const profile = await analyzeVoice(dataString);
      if (hasBackend()) {
        const saved = await apiCreateProfile(profile);
        if (saved) {
          setVoiceProfile(saved);
          localStorage.setItem('voxstream_profile_id', saved.id!);
        } else {
          setVoiceProfile(profile);
          localStorage.setItem('voxstream_profile', JSON.stringify(profile));
        }
      } else {
        setVoiceProfile(profile);
        localStorage.setItem('voxstream_profile', JSON.stringify(profile));
      }

      // Simulate "Model Building" progress
      setTimeout(() => {
        setIsBuilding(false);
        setView(AppView.STUDIO);
      }, 3000);
    } catch (err) {
      console.error(err);
      setIsBuilding(false);
    }
  };

  const renderOnboarding = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12 py-12">
      <div className="space-y-6 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-sm font-semibold mb-4">
          <AudioWaveform className="w-4 h-4" />
          Next-Gen AI Voice Production
        </div>
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
          Your Voice, <br />
          <span className="gradient-text">Only Smarter.</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          Create a perfect digital twin of your own voice. Record once, 
          then generate narrations, podcasts, and presentations in minutes—never step in a recording booth again.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left">
        {[
          { icon: Mic2, title: "Personal Clone", desc: "Build a high-fidelity model based on your unique vocal traits." },
          { icon: Zap, title: "Live Plugin Mode", desc: "Enhance your voice in real-time during meetings and streams." },
          { icon: ShieldCheck, title: "Safe & Secure", desc: "Built-in safety layers ensure your voice belongs only to you." },
        ].map((feat, i) => (
          <div key={i} className="glass p-6 rounded-3xl border-white/5 space-y-3">
            <feat.icon className="w-8 h-8 text-indigo-500" />
            <h3 className="font-bold text-lg">{feat.title}</h3>
            <p className="text-sm text-slate-500">{feat.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 pt-8">
        <button 
          onClick={() => setView(AppView.RECORDING)}
          className="group relative px-10 py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg flex items-center gap-3 shadow-2xl shadow-indigo-500/30 transition-all hover:-translate-y-1"
        >
          Get Started <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <div className="flex items-center gap-4 text-slate-500 text-sm">
          <span className="flex items-center gap-1.5"><Lock className="w-4 h-4" /> Consent Verified</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Professional Grade</span>
        </div>
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-10 text-center">
      <div className="relative">
        <div className="w-32 h-32 rounded-full border-4 border-indigo-500/20 flex items-center justify-center">
          <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
        </div>
        <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 animate-pulse" />
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">Building Your Voice Model</h2>
        <p className="text-slate-400 max-w-md mx-auto">
          Our AI is currently mapping your unique vocal fingerprint, emotion capability profile, and pitch ranges.
        </p>
      </div>
      <div className="w-full max-w-xs space-y-3">
        {[
          "Analyzing traits...",
          "Mapping pitch ranges...",
          "Detecting style...",
          "Building fingerprint..."
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-3 text-sm text-slate-500 justify-center">
            <CheckCircle2 className="w-4 h-4 text-indigo-500" />
            {step}
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    voiceProfile && (
      <div className="space-y-8">
        <header>
          <h2 className="text-3xl font-bold mb-2">Voice Identity Profile</h2>
          <p className="text-slate-400">The analytical blueprint of your digital voice twin.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-3xl border-white/5 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Fingerprint ID</p>
                <code className="text-indigo-400">{voiceProfile.fingerprint}</code>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Consistency Score</p>
                <span className="text-2xl font-bold text-green-500">{voiceProfile.consistencyScore}%</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                Vocal Traits
              </h3>
              <div className="flex flex-wrap gap-2">
                {voiceProfile.traits.map((t, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recommended Use</p>
              <p className="text-slate-300">{voiceProfile.bestUsedFor}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-indigo-600/10 border border-indigo-500/20">
              <h4 className="font-bold mb-2">Tone Mapping</h4>
              <p className="text-sm text-slate-400">{voiceProfile.toneRange} • {voiceProfile.emotionRange} emotional bandwidth.</p>
            </div>
            
            <button 
              onClick={() => setView(AppView.STUDIO)}
              className="w-full py-4 rounded-2xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
            >
              Enter Production Studio
            </button>
          </div>
        </div>
      </div>
    )
  );

  return (
    <Layout activeView={view} onViewChange={setView}>
      {view === AppView.ONBOARDING && renderOnboarding()}
      {view === AppView.RECORDING && <CaptureStep onComplete={handleCaptureComplete} />}
      {view === AppView.ANALYSIS && renderAnalysis()}
      {view === AppView.STUDIO && voiceProfile && <Studio profile={voiceProfile} />}
      {view === AppView.PROFILE && renderProfile()}
      {view === AppView.PLUGIN && <PluginMode />}
    </Layout>
  );
};

export default App;
