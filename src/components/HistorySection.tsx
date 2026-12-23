import React from 'react';
import { History as HistoryIcon, Download, Trash2, ExternalLink } from 'lucide-react';
import { HistoryItem } from '../types';
import { PlatformIcon, formatPlatformName } from './PlatformIcon';

interface HistorySectionProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onRedownload: (item: HistoryItem) => void;
  onDeleteItem: (id: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ 
  history, 
  onClearHistory, 
  onRedownload, 
  onDeleteItem 
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center neon-glow-blue">
              <HistoryIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Historique & Gestionnaire</h3>
              <p className="text-xs text-slate-400">Retrouvez tous vos fichiers précédemment téléchargés</p>
            </div>
          </div>

          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold transition"
            >
              <Trash2 className="w-4 h-4" />
              <span>Effacer l'historique</span>
            </button>
          )}
        </div>

        {/* History List */}
        {history.length === 0 ? (
          <div className="text-center py-16 glass-input rounded-2xl border border-white/5 space-y-3">
            <HistoryIcon className="w-10 h-10 text-slate-600 mx-auto animate-pulse" />
            <p className="text-sm text-slate-400">Aucun téléchargement dans l'historique pour le moment.</p>
            <p className="text-xs text-slate-500">Vos fichiers récupérés apparaîtront ici automatiquement.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {history.map((item) => (
              <div 
                key={item.id}
                className="p-4 rounded-2xl glass-input border border-white/10 hover:border-white/20 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img src={item.thumbnail} alt="" className="w-20 aspect-video rounded-xl object-cover shrink-0 border border-white/10" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                        <PlatformIcon platform={item.platform} className="w-3 h-3" />
                        {formatPlatformName(item.platform)}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        {item.format}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
                    <div className="text-xs text-slate-400 flex items-center gap-3">
                      <span>Qualité : {item.quality}</span>
                      <span>• Poids : {item.size}</span>
                      <span>• {item.downloadDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => onRedownload(item)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-md"
                    title="Re-télécharger"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Télécharger</span>
                  </button>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition"
                    title="Supprimer de l'historique"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
