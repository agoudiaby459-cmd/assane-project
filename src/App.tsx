import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { HeroExtractor } from './components/HeroExtractor';
import { MediaPreview } from './components/MediaPreview';
import { BatchDownload } from './components/BatchDownload';
import { MiniStudio } from './components/MiniStudio';
import { HistorySection } from './components/HistorySection';
import { ApiSection } from './components/ApiSection';
import { SettingsSection } from './components/SettingsSection';
import { generateMockMedia } from './data/mockData';
import { MediaInfo, MediaFormat, ActiveDownload, HistoryItem, Settings } from './types';
import { Download, Check, AlertCircle, X, Loader2 } from 'lucide-react';
import { PlatformIcon, formatPlatformName } from './components/PlatformIcon';

export function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [url, setUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [mediaInfo, setMediaInfo] = useState<MediaInfo | null>(null);

  // Active Downloads state
  const [activeDownloads, setActiveDownloads] = useState<ActiveDownload[]>([
    {
      id: 'dl-1',
      title: 'Cyberpunk 2077 - Official Cinematic 4K Trailer',
      thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      platform: 'youtube',
      format: 'mp4',
      quality: '1080p Full HD',
      progress: 68,
      speed: '12.4 Mo/s',
      eta: '00:04',
      status: 'downloading',
      size: '385 Mo'
    }
  ]);

  // History state
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 'hist-1',
      title: 'Coding secrets that will save you 100+ hours',
      platform: 'tiktok',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
      format: 'mp4',
      quality: 'Original HD',
      size: '24.5 Mo',
      downloadDate: "Aujourd'hui, 14:20",
      type: 'video'
    },
    {
      id: 'hist-2',
      title: 'Sunset vibes in Santorini 🌅✨ Architectural paradise',
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&auto=format&fit=crop&q=80',
      format: 'mp3',
      quality: 'Audio Reel',
      size: '1.8 Mo',
      downloadDate: 'Hier, 19:45',
      type: 'audio'
    }
  ]);

  // Settings state
  const [settings, setSettings] = useState<Settings>({
    defaultFolder: '/Users/assane/Downloads/AssaneGrabber',
    defaultVideoQuality: '1080p',
    defaultAudioFormat: '320kbps',
    watermarkRemoval: true,
    autoCopyClipboard: true,
    notifications: true,
    theme: 'dark'
  });

  const handleAnalyze = (targetUrl: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const info = generateMockMedia(targetUrl);
      setMediaInfo(info);
      setIsAnalyzing(false);
    }, 900);
  };

  const handleStartDownload = (format: MediaFormat, type: 'video' | 'audio' | 'image', options?: any) => {
    if (!mediaInfo) return;

    const newDownload: ActiveDownload = {
      id: 'dl-' + Math.random().toString(36).substring(7),
      title: mediaInfo.title,
      thumbnail: mediaInfo.thumbnail,
      platform: mediaInfo.platform,
      format: format.ext,
      quality: format.quality,
      progress: 100,
      speed: '0 Ko/s',
      eta: 'Terminé',
      status: 'completed',
      size: format.size
    };

    setActiveDownloads(prev => [newDownload, ...prev]);

    // Add to history
    const newHistoryItem: HistoryItem = {
      id: 'hist-' + Math.random().toString(36).substring(7),
      title: mediaInfo.title,
      platform: mediaInfo.platform,
      thumbnail: mediaInfo.thumbnail,
      format: format.ext,
      quality: format.quality,
      size: format.size,
      downloadDate: "À l'instant",
      type: type === 'audio' ? 'audio' : type === 'image' ? 'image' : 'video'
    };

    setHistory(prev => [newHistoryItem, ...prev]);
  };

  const handleStartBatch = (urls: string[]) => {
    urls.forEach((u, i) => {
      setTimeout(() => {
        const batchDl: ActiveDownload = {
          id: 'batch-' + Math.random().toString(36).substring(7),
          title: `Fichier Lot #${i + 1} (${u.substring(0, 30)}...)`,
          thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
          platform: 'youtube',
          format: 'zip',
          quality: 'Pack ZIP HD',
          progress: 100,
          speed: '0',
          eta: 'Terminé',
          status: 'completed',
          size: '45 Mo'
        };
        setActiveDownloads(prev => [batchDl, ...prev]);
      }, i * 500);
    });
  };

  return (
    <div className="flex h-screen bg-[#090a0f] text-slate-100 overflow-hidden font-['Outfit',sans-serif]">
      
      {/* Desktop Sidebar */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        activeDownloadsCount={activeDownloads.filter(d => d.status === 'downloading').length + 1} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-20 md:pb-0">
        
        {/* Top Header Bar for Mobile / Status */}
        <header className="glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-3 md:hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
              <Download className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-extrabold text-sm tracking-tight gradient-text">ASSANE GRABBER</h1>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Moteur d'extraction v3.4 actif • Prêt à télécharger</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass-input border border-white/10 text-xs">
              <span className="text-slate-400">Stockage :</span>
              <span className="text-blue-400 font-mono font-bold">14.8 Go libres</span>
            </div>
          </div>
        </header>

        {/* Tab Content Router */}
        <main className="flex-1">
          {currentTab === 'home' && (
            <div className="space-y-6 pb-12">
              <HeroExtractor 
                url={url} 
                setUrl={setUrl} 
                onAnalyze={handleAnalyze} 
                isAnalyzing={isAnalyzing} 
              />

              {mediaInfo && (
                <MediaPreview 
                  media={mediaInfo} 
                  onStartDownload={handleStartDownload}
                  onOpenStudio={(m) => setCurrentTab('studio')}
                />
              )}

              {/* Active Downloads Floating / Bottom Widget */}
              {activeDownloads.length > 0 && (
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                  <div className="glass-panel rounded-3xl border border-white/15 p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Download className="w-4 h-4 text-blue-400" />
                        <span>Téléchargements Récents & En Cours ({activeDownloads.length})</span>
                      </h4>
                      <span className="text-xs text-emerald-400 font-medium">Enregistré dans: {settings.defaultFolder}</span>
                    </div>

                    <div className="space-y-3">
                      {activeDownloads.slice(0, 3).map((dl) => (
                        <div key={dl.id} className="p-3.5 rounded-2xl glass-input border border-white/10 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <img src={dl.thumbnail} alt="" className="w-14 aspect-video rounded-lg object-cover shrink-0 border border-white/10" />
                            <div className="overflow-hidden">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">
                                  {dl.format}
                                </span>
                                <span className="text-xs text-slate-300 font-bold truncate">{dl.title}</span>
                              </div>
                              <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-1">
                                <span>{dl.quality}</span>
                                <span>• {dl.size}</span>
                                <span>• <span className="text-emerald-400 font-semibold">{dl.eta}</span></span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {dl.status === 'completed' ? (
                              <span className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-xl text-xs font-bold border border-emerald-500/30">
                                <Check className="w-3.5 h-3.5" /> Prêt
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-xl text-xs font-bold border border-blue-500/30">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" /> {dl.progress}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentTab === 'batch' && (
            <BatchDownload onStartBatch={handleStartBatch} />
          )}

          {currentTab === 'studio' && (
            <MiniStudio currentMedia={mediaInfo} />
          )}

          {currentTab === 'history' && (
            <HistorySection 
              history={history} 
              onClearHistory={() => setHistory([])}
              onRedownload={(item) => alert(`Re-téléchargement de ${item.title}`)}
              onDeleteItem={(id) => setHistory(prev => prev.filter(h => h.id !== id))}
            />
          )}

          {currentTab === 'api' && (
            <ApiSection />
          )}

          {currentTab === 'settings' && (
            <SettingsSection settings={settings} setSettings={setSettings} />
          )}
        </main>

        {/* Footer */}
        <footer className="glass-panel border-t border-white/5 py-4 px-6 text-center text-xs text-slate-500">
          Assane Media Grabber Pro • Conçu avec React, Tailwind & Lucide par Assane Moussa Goudiaby.
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav currentTab={currentTab} setCurrentTab={setCurrentTab} />

    </div>
  );
}

export default App;
