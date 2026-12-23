import React, { useState } from 'react';
import { Wrench, Scissors, Sliders, Check, RefreshCw } from 'lucide-react';
import { MediaInfo } from '../types';

interface MiniStudioProps {
  currentMedia: MediaInfo | null;
}

export const MiniStudio: React.FC<MiniStudioProps> = ({ currentMedia }) => {
  const [trimStart, setTrimStart] = useState<number>(0);
  const [trimEnd, setTrimEnd] = useState<number>(45);
  const [compressionLevel, setCompressionLevel] = useState<number>(80);
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleProcess = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Mini-Studio d'Édition Intégré</h3>
            <p className="text-xs text-slate-400">Coupez, recadrez ou compressez votre fichier avant de lancer le téléchargement final</p>
          </div>
        </div>

        {/* Media Preview Box */}
        {currentMedia ? (
          <div className="p-4 rounded-2xl glass-input border border-white/10 flex items-center gap-4">
            <img src={currentMedia.thumbnail} alt="" className="w-20 aspect-video rounded-xl object-cover" />
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded">Média Actif Sélectionné</span>
              <h4 className="text-sm font-bold text-white mt-1">{currentMedia.title}</h4>
              <p className="text-xs text-slate-400">Auteur : {currentMedia.author}</p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl glass-input border border-white/10 text-center text-xs text-slate-400">
            Aucun média sélectionné. Vous éditez le préréglage universel par défaut.
          </div>
        )}

        {/* Tool Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Tool 1: Trim Video */}
          <div className="p-5 rounded-2xl glass-input border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Scissors className="w-4 h-4 text-purple-400" />
              <span>Découpe Vidéo (Trim Start / End)</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Début: 00:{trimStart < 10 ? '0' + trimStart : trimStart}</span>
                  <span>Fin: 00:{trimEnd < 10 ? '0' + trimEnd : trimEnd}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="60" 
                  value={trimEnd} 
                  onChange={(e) => setTrimEnd(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-slate-800 rounded-lg h-2 cursor-pointer" 
                />
              </div>
              <p className="text-[11px] text-slate-500">Permet d'extraire uniquement la séquence souhaitée sans ré-encoder l'ensemble.</p>
            </div>
          </div>

          {/* Tool 2: Compression & Quality */}
          <div className="p-5 rounded-2xl glass-input border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Sliders className="w-4 h-4 text-blue-400" />
              <span>Compression Intelligente ({compressionLevel}%)</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Poids cible</span>
                  <span className="text-blue-400 font-mono">~{Math.round(compressionLevel * 0.35)} Mo</span>
                </div>
                <input 
                  type="range" 
                  min="30" 
                  max="100" 
                  value={compressionLevel} 
                  onChange={(e) => setCompressionLevel(Number(e.target.value))}
                  className="w-full accent-blue-500 bg-slate-800 rounded-lg h-2 cursor-pointer" 
                />
              </div>
              <p className="text-[11px] text-slate-500">Réduit la taille du fichier sans perte perceptible de qualité visuelle.</p>
            </div>
          </div>

        </div>

        {/* Aspect Ratio Selector */}
        <div className="p-5 rounded-2xl glass-input border border-white/10 space-y-3">
          <span className="text-xs font-bold text-slate-300">Format d'image / Recadrage (Aspect Ratio)</span>
          <div className="flex flex-wrap gap-3">
            {['16:9 (Paysage)', '9:16 (Story / Reel)', '1:1 (Carré Instagram)', '4:3 (Classique)'].map((ratio, idx) => (
              <button
                key={idx}
                onClick={() => setAspectRatio(ratio)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                  aspectRatio === ratio
                    ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                    : 'glass-input border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={handleProcess}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-white shadow-xl transition ${
              savedSuccess ? 'bg-emerald-600' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
            }`}
          >
            {savedSuccess ? (
              <>
                <Check className="w-5 h-5" />
                <span>Modifications Appliquées !</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-5 h-5" />
                <span>Appliquer les Modifications & Télécharger</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
