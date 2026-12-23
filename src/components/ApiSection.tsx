import React, { useState } from 'react';
import { Code, Terminal, Copy, Check, ShieldCheck, Key } from 'lucide-react';

export const ApiSection: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const sampleCode = `curl -X POST "https://api.assanegrabber.io/v1/extract" \\
  -H "Authorization: Bearer ag_live_9988223344" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "quality": "1080p"}'`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center">
            <Code className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">API Développeur & Extensions</h3>
            <p className="text-xs text-slate-400">Intégrez Assane Grabber directement dans vos applications ou scripts d'automatisation</p>
          </div>
        </div>

        {/* API Key Box */}
        <div className="p-5 rounded-2xl glass-input border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" /> Votre Clé API personnelle
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">Active (Plan Pro)</span>
          </div>
          <div className="flex items-center gap-2 bg-black/60 p-3 rounded-xl border border-white/10">
            <span className="font-mono text-sm text-cyan-300 flex-1">ag_live_99882233445566778899</span>
            <button 
              onClick={() => alert('Clé copiée !')}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition"
            >
              Copier la clé
            </button>
          </div>
        </div>

        {/* Code Example */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" /> Exemple cURL / API REST
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copié !' : 'Copier le code'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-2xl bg-black/80 border border-white/10 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
            {sampleCode}
          </pre>
        </div>

        {/* Browser Extension banner */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Extension Navigateur Chrome & Firefox
            </h4>
            <p className="text-xs text-slate-300">Détecte automatiquement les vidéos lues sur le web et propose un bouton de téléchargement instantané.</p>
          </div>
          <button 
            onClick={() => alert("Téléchargement de l'extension simulé avec succès !")}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold shadow-lg hover:from-blue-500 hover:to-purple-500 transition shrink-0"
          >
            Télécharger l'Extension
          </button>
        </div>

      </div>
    </div>
  );
};
