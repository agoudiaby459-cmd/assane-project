import React, { useState, useEffect } from 'react';
import { 
  ClipboardPaste, 
  Search, 
  Sparkles, 
  X, 
  Loader2,
  Link2
} from 'lucide-react';
import { detectPlatform } from '../data/mockData';
import { PlatformIcon, formatPlatformName } from './PlatformIcon';
import { PlatformType } from '../types';

interface HeroExtractorProps {
  url: string;
  setUrl: (url: string) => void;
  onAnalyze: (url: string) => void;
  isAnalyzing: boolean;
}

export const HeroExtractor: React.FC<HeroExtractorProps> = ({ 
  url, 
  setUrl, 
  onAnalyze, 
  isAnalyzing 
}) => {
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformType>('unknown');

  useEffect(() => {
    setDetectedPlatform(detectPlatform(url));
  }, [url]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        onAnalyze(text);
      }
    } catch (err) {
      // Fallback sample if clipboard blocked in preview iframe
      const fallbackUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
      setUrl(fallbackUrl);
      onAnalyze(fallbackUrl);
    }
  };

  const handleExampleClick = (exampleUrl: string) => {
    setUrl(exampleUrl);
    onAnalyze(exampleUrl);
  };

  const examples = [
    { label: 'YouTube 4K', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', platform: 'youtube' as PlatformType },
    { label: 'TikTok Sans Filigrane', url: 'https://www.tiktok.com/@developer/video/731234567890', platform: 'tiktok' as PlatformType },
    { label: 'Instagram Reel', url: 'https://www.instagram.com/reel/C3xYz12345/', platform: 'instagram' as PlatformType },
    { label: 'X / Twitter HD', url: 'https://twitter.com/NASA/status/175000000000', platform: 'twitter' as PlatformType },
    { label: 'Pinterest Image UHD', url: 'https://pinterest.com/pin/1234567890/', platform: 'pinterest' as PlatformType },
  ];

  return (
    <div className="relative py-8 md:py-12 px-4 sm:px-6 text-center max-w-4xl mx-auto">
      {/* Ambient Neon Glows */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-48 bg-blue-600/20 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-10 left-1/3 w-72 h-40 bg-purple-600/20 blur-[90px] pointer-events-none rounded-full" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-xs font-medium text-blue-300 mb-6 animate-fade-in">
        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
        <span>Extraction Ultra-Rapide • 4K, 1080p, MP3, Sans Filigrane</span>
      </div>

      {/* Main Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
        Téléchargez n'importe quel média <br className="hidden sm:block" />
        <span className="gradient-text">en un instant.</span>
      </h2>
      <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mb-8">
        Collez simplement l'URL d'une vidéo, d'un Reel, d'un audio ou d'une image depuis YouTube, TikTok, Instagram, X, Pinterest ou un lien direct.
      </p>

      {/* Main Search / Extraction Bar */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          if (url.trim()) onAnalyze(url.trim());
        }}
        className="relative max-w-3xl mx-auto"
      >
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-2xl glass-panel border border-white/15 shadow-2xl neon-glow-blue transition-all duration-300 focus-within:border-blue-500/50">
          
          {/* Dynamic Platform Icon Indicator */}
          <div className="flex items-center flex-1 px-3 py-1">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mr-3">
              {url ? (
                <PlatformIcon platform={detectedPlatform} className="w-5 h-5" />
              ) : (
                <Link2 className="w-5 h-5 text-slate-400" />
              )}
            </div>
            
            <div className="flex-1 flex flex-col text-left">
              {url && detectedPlatform !== 'unknown' && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-0.5">
                  {formatPlatformName(detectedPlatform)} détecté
                </span>
              )}
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Collez votre lien vidéo ou image ici (https://...)"
                className="w-full bg-transparent text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none"
              />
            </div>

            {url && (
              <button
                type="button"
                onClick={() => setUrl('')}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition"
                title="Effacer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 px-1 sm:px-0">
            <button
              type="button"
              onClick={handlePaste}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-medium transition"
              title="Coller depuis le presse-papier"
            >
              <ClipboardPaste className="w-4 h-4 text-purple-400" />
              <span>Coller</span>
            </button>

            <button
              type="submit"
              disabled={isAnalyzing || !url.trim()}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyse...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Analyser</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Quick Example Links */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-slate-500 font-medium mr-1">Exemples rapides :</span>
        {examples.map((ex, i) => (
          <button
            key={i}
            onClick={() => handleExampleClick(ex.url)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-input hover:bg-white/10 text-xs text-slate-300 transition border border-white/5 hover:border-blue-500/30"
          >
            <PlatformIcon platform={ex.platform} className="w-3.5 h-3.5" />
            <span>{ex.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
