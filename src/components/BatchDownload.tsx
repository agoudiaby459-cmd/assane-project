import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Trash2, 
  Play, 
  FileArchive, 
  CheckCircle, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';
import { detectPlatform } from '../data/mockData';
import { PlatformIcon } from './PlatformIcon';

interface BatchDownloadProps {
  onStartBatch: (urls: string[]) => void;
}

export const BatchDownload: React.FC<BatchDownloadProps> = ({ onStartBatch }) => {
  const [inputText, setInputText] = useState<string>('');
  const [linksList, setLinksList] = useState<string[]>([
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://www.tiktok.com/@developer/video/731234567890',
    'https://www.instagram.com/reel/C3xYz12345/'
  ]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<boolean>(false);

  const handleAddLink = () => {
    if (!inputText.trim()) return;
    const newLinks = inputText
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 5 && !linksList.includes(l));
    
    if (newLinks.length > 0) {
      setLinksList(prev => [...prev, ...newLinks]);
      setInputText('');
    }
  };

  const handleRemoveLink = (index: number) => {
    setLinksList(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setLinksList([]);
  };

  const handleTriggerBatch = () => {
    if (linksList.length === 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSuccessMsg(true);
      onStartBatch(linksList);
      setTimeout(() => setSuccessMsg(false), 4000);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center neon-glow-purple">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Téléchargement par Lot (Batch)</h3>
              <p className="text-xs text-slate-400">Collez jusqu'à 20 liens simultanément pour les récupérer dans un unique fichier .ZIP</p>
            </div>
          </div>

          <div className="bg-purple-500/10 border border-purple-500/30 px-3 py-1.5 rounded-full text-xs font-bold text-purple-300">
            {linksList.length} / 20 liens prêts
          </div>
        </div>

        {/* Text Input Area */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <span>Collez vos liens (un par ligne ou séparés par des espaces) :</span>
          </label>
          <textarea
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=...&#10;https://www.tiktok.com/@...&#10;https://www.instagram.com/reel/..."
            className="w-full rounded-2xl glass-input p-4 text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
          />
          <div className="flex justify-end">
            <button
              onClick={handleAddLink}
              disabled={!inputText.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter à la file d'attente</span>
            </button>
          </div>
        </div>

        {/* Links Queue List */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              File d'attente ({linksList.length})
            </span>
            {linksList.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-xs text-red-400 hover:text-red-300 font-medium transition"
              >
                Tout effacer
              </button>
            )}
          </div>

          {linksList.length === 0 ? (
            <div className="text-center py-10 glass-input rounded-2xl border border-white/5 text-slate-500 text-xs">
              Aucun lien dans la file d'attente. Ajoutez des liens ci-dessus.
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {linksList.map((link, idx) => {
                const platform = detectPlatform(link);
                return (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl glass-input border border-white/5 hover:border-white/20 transition"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <PlatformIcon platform={platform} className="w-4 h-4 shrink-0" />
                      <span className="text-xs text-slate-300 font-mono truncate">{link}</span>
                    </div>
                    <button
                      onClick={() => handleRemoveLink(idx)}
                      className="p-1 text-slate-500 hover:text-red-400 transition"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <FileArchive className="w-4 h-4 text-purple-400" />
            <span>Compression ZIP automatique avec rapport de téléchargement</span>
          </div>

          <button
            onClick={handleTriggerBatch}
            disabled={linksList.length === 0 || isProcessing}
            className={`w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3.5 rounded-2xl font-bold text-white shadow-xl transition ${
              successMsg
                ? 'bg-emerald-600'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 neon-glow-purple'
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Création du ZIP en cours...</span>
              </>
            ) : successMsg ? (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Archive ZIP prête et téléchargée !</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>Télécharger le Pack ZIP ({linksList.length} fichiers)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
