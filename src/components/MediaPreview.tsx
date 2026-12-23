import React, { useState } from 'react';
import { 
  Download, 
  Video, 
  Music, 
  Image as ImageIcon, 
  Scissors, 
  Check, 
  Clock, 
  Eye, 
  ShieldCheck,
  FileCheck,
  Maximize2
} from 'lucide-react';
import { MediaInfo, MediaFormat } from '../types';
import { PlatformIcon, formatPlatformName } from './PlatformIcon';

interface MediaPreviewProps {
  media: MediaInfo;
  onStartDownload: (format: MediaFormat, type: 'video' | 'audio' | 'image', options?: any) => void;
  onOpenStudio: (media: MediaInfo) => void;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({ 
  media, 
  onStartDownload, 
  onOpenStudio 
}) => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'image'>('video');
  const [selectedFormatId, setSelectedFormatId] = useState<string>(
    media.formats.video[0]?.id || media.formats.image[0]?.id || media.formats.audio[0]?.id || ''
  );
  const [watermarkRemoval, setWatermarkRemoval] = useState<boolean>(true);
  const [trimStart, setTrimStart] = useState<string>('00:00');
  const [trimEnd, setTrimEnd] = useState<string>(media.duration || '01:00');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  // Auto switch tab if video has no formats but image does
  React.useEffect(() => {
    if (media.formats.video.length === 0 && media.formats.image.length > 0) {
      setActiveTab('image');
      setSelectedFormatId(media.formats.image[0].id);
    } else if (media.formats.video.length > 0) {
      setActiveTab('video');
      setSelectedFormatId(media.formats.video[0].id);
    }
  }, [media]);

  const getCurrentFormats = (): MediaFormat[] => {
    switch (activeTab) {
      case 'video': return media.formats.video;
      case 'audio': return media.formats.audio;
      case 'image': return media.formats.image;
      default: return [];
    }
  };

  const handleDownloadClick = () => {
    const formats = getCurrentFormats();
    const format = formats.find(f => f.id === selectedFormatId) || formats[0];
    if (!format) return;

    onStartDownload(format, activeTab, {
      watermarkRemoval,
      trim: { start: trimStart, end: trimEnd }
    });

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const formats = getCurrentFormats();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-12 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
        
        {/* Top Header Card */}
        <div className="p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-transparent flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-28 sm:w-36 aspect-video rounded-2xl overflow-hidden shadow-lg border border-white/10 group shrink-0">
              <img 
                src={media.thumbnail} 
                alt={media.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
              />
              {media.duration && (
                <div className="absolute bottom-1.5 right-1.5 bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-mono text-white font-bold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-blue-400" />
                  {media.duration}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                  <PlatformIcon platform={media.platform} className="w-3.5 h-3.5" />
                  {formatPlatformName(media.platform)}
                </span>
                {media.uploadDate && (
                  <span className="text-xs text-slate-400 hidden sm:inline">• {media.uploadDate}</span>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white line-clamp-2 leading-snug">
                {media.title}
              </h3>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  {media.authorAvatar && (
                    <img src={media.authorAvatar} alt={media.author} className="w-5 h-5 rounded-full object-cover" />
                  )}
                  <span className="font-medium text-slate-300">{media.author}</span>
                </div>
                {media.views && (
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> {media.views}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenStudio(media)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-input hover:bg-white/10 border border-white/10 text-xs font-semibold text-purple-300 transition shrink-0"
          >
            <Scissors className="w-4 h-4 text-purple-400" />
            <span>Mini-Studio Édition</span>
          </button>
        </div>

        {/* Tabs for Format Selection */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => {
                  setActiveTab('video');
                  if (media.formats.video[0]) setSelectedFormatId(media.formats.video[0].id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'video'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md neon-glow-blue'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Vidéo ({media.formats.video.length})</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('audio');
                  if (media.formats.audio[0]) setSelectedFormatId(media.formats.audio[0].id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'audio'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md neon-glow-blue'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Music className="w-4 h-4" />
                <span>Audio ({media.formats.audio.length})</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('image');
                  if (media.formats.image[0]) setSelectedFormatId(media.formats.image[0].id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'image'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md neon-glow-blue'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Image / Miniature ({media.formats.image.length})</span>
              </button>
            </div>

            {/* Extra options badge */}
            {activeTab === 'video' && (
              <label className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 px-3 py-2 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10 transition">
                <input 
                  type="checkbox" 
                  checked={watermarkRemoval} 
                  onChange={(e) => setWatermarkRemoval(e.target.checked)}
                  className="rounded border-slate-700 text-blue-600 focus:ring-blue-500 bg-slate-900"
                />
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Mode Sans Filigrane (Anti-Watermark)</span>
              </label>
            )}
          </div>

          {/* Formats Grid */}
          {formats.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              Aucun format disponible pour cette catégorie.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formats.map((fmt) => {
                const isSelected = selectedFormatId === fmt.id;
                return (
                  <div
                    key={fmt.id}
                    onClick={() => setSelectedFormatId(fmt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg neon-glow-blue'
                        : 'glass-input border-white/10 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-blue-400 bg-blue-500 text-white' : 'border-slate-600 bg-slate-800'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <div>
                        <div className="font-bold text-sm flex items-center gap-2">
                          <span>{fmt.quality}</span>
                          <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-300 font-mono">
                            {fmt.ext}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-3 mt-0.5">
                          <span>Résolution: {fmt.resolution}</span>
                          {fmt.fps && <span>• {fmt.fps} FPS</span>}
                          {fmt.codec && <span>• {fmt.codec}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded-lg border border-blue-500/20">
                        {fmt.size}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Download Action Footer */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span>Garantie 100% sans virus, encodage haute fidélité</span>
            </div>

            <button
              onClick={handleDownloadClick}
              disabled={!selectedFormatId}
              className={`w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-white shadow-xl transition-all duration-300 ${
                downloadSuccess
                  ? 'bg-emerald-600 shadow-emerald-600/40'
                  : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-blue-600/40 neon-glow-blue'
              }`}
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-5 h-5 animate-bounce" />
                  <span>Téléchargement Lancé !</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 animate-pulse" />
                  <span>Télécharger Maintenant ({activeTab.toUpperCase()})</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
