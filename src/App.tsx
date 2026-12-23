import React, { useState, useEffect } from 'react';
import { 
  Download, Film, Music, Globe, Sparkles, Settings, History, 
  HelpCircle, CheckCircle2, AlertCircle, RefreshCw, Copy, ExternalLink, 
  Trash2, Shield, Zap, Server, Code, HardDrive, ListVideo, Play, 
  Sliders, Info, ChevronRight, Lock, Unlock, Moon, Sun, ArrowDown,
  FileText, Check, Cpu, CloudLightning, Video, Radio, Tv
} from 'lucide-react';

interface DownloadItem {
  id: string;
  url: string;
  platform: 'youtube' | 'tiktok' | 'instagram' | 'facebook' | 'twitter' | 'vimeo' | 'soundcloud' | 'other';
  title: string;
  thumbnail: string;
  duration: string;
  author: string;
  quality: string;
  format: 'mp4' | 'mp3' | 'webm' | 'm4a';
  fileSize: string;
  progress: number;
  status: 'pending' | 'downloading' | 'completed' | 'failed';
  speed: string;
  eta: string;
  downloadUrl?: string;
  timestamp: string;
}

export default function App() {
  const [urlInput, setUrlInput] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<'mp4' | 'mp3' | 'webm' | 'm4a'>('mp4');
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [audioBitrate, setAudioBitrate] = useState('320kbps');
  const [downloads, setDownloads] = useState<DownloadItem[]>([
    {
      id: 'dl-1',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      platform: 'youtube',
      title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      duration: '3:32',
      author: 'RickAstleyVEVO',
      quality: '1080p',
      format: 'mp4',
      fileSize: '45.2 MB',
      progress: 100,
      status: 'completed',
      speed: '0 KB/s',
      eta: '0s',
      timestamp: 'Il y a 10 minutes'
    }
  ]);
  const [activeTab, setActiveTab] = useState<'downloader' | 'batch' | 'history' | 'settings' | 'api'>('downloader');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<any | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [batchUrls, setBatchUrls] = useState('');
  const [batching, setBatching] = useState(false);

  // Quick preset URLs for testing
  const presetExamples = [
    { name: 'YouTube 4K', url: 'https://www.youtube.com/watch?v=ScMzIvxBSi4', platform: 'youtube', icon: Tv, color: 'text-red-500' },
    { name: 'TikTok Viral', url: 'https://www.tiktok.com/@creator/video/7123456789', platform: 'tiktok', icon: Film, color: 'text-cyan-400' },
    { name: 'Instagram Reel', url: 'https://www.instagram.com/reel/C3Xyz1234/', platform: 'instagram', icon: Sparkles, color: 'text-pink-500' },
    { name: 'SoundCloud Track', url: 'https://soundcloud.com/artist/epic-cinematic-mix', platform: 'soundcloud', icon: Music, color: 'text-orange-500' }
  ];

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const detectPlatform = (url: string): DownloadItem['platform'] => {
    const lower = url.toLowerCase();
    if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
    if (lower.includes('tiktok.com')) return 'tiktok';
    if (lower.includes('instagram.com')) return 'instagram';
    if (lower.includes('facebook.com') || lower.includes('fb.watch')) return 'facebook';
    if (lower.includes('twitter.com') || lower.includes('x.com')) return 'twitter';
    if (lower.includes('vimeo.com')) return 'vimeo';
    if (lower.includes('soundcloud.com')) return 'soundcloud';
    return 'other';
  };

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      showNotification('Veuillez entrer une URL valide de vidéo ou de musique.');
      return;
    }

    setIsAnalyzing(true);
    setAnalyzedData(null);

    setTimeout(() => {
      setIsAnalyzing(false);
      const plat = detectPlatform(urlInput);
      const mockTitles: Record<string, string> = {
        youtube: 'ASSANE AI 4K Masterclass - Full Stack Engineering 2025 (Official Stream)',
        tiktok: 'Viral Coding Trend 2025 #developer #assaneai',
        instagram: 'Behind the scenes at ASSANE AI Cloud Labs Paris',
        soundcloud: 'Lo-Fi Coding Beats to Relax & Compile To (3 Hour Session)',
        facebook: 'Live Q&A Session with Software Architect Assane Moussa Goudiaby',
        twitter: 'Announcing ASSANE Downloader Pro v3.5 Ultra Edition',
        other: 'Media Stream Universal Stream #4092'
      };

      const mockData = {
        url: urlInput,
        platform: plat,
        title: mockTitles[plat] || 'High Quality Media Stream Ultra 1080p',
        author: plat === 'youtube' ? 'ASSANE Tech Channel' : `@creator_${plat}`,
        duration: '14:28',
        thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        qualities: ['2160p (4K)', '1440p (2K)', '1080p (Full HD)', '720p (HD)', '480p (SD)'],
        audioFormats: ['FLAC Lossless', 'MP3 320kbps', 'AAC 256kbps', 'M4A'],
        fileSizes: {
          '2160p (4K)': '1.4 GB',
          '1440p (2K)': '820 MB',
          '1080p (Full HD)': '345 MB',
          '720p (HD)': '180 MB',
          '480p (SD)': '95 MB'
        }
      };
      setAnalyzedData(mockData);
      showNotification('Média analysé avec succès ! Choisissez vos options.');
    }, 1200);
  };

  const startDownload = (dataToDownload?: any) => {
    const itemData = dataToDownload || analyzedData;
    if (!itemData) return;

    const newDownload: DownloadItem = {
      id: 'dl-' + Date.now(),
      url: itemData.url,
      platform: itemData.platform,
      title: itemData.title,
      thumbnail: itemData.thumbnail,
      duration: itemData.duration,
      author: itemData.author,
      quality: selectedQuality,
      format: selectedFormat,
      fileSize: itemData.fileSizes?.[selectedQuality] || (selectedFormat === 'mp3' ? '12.4 MB' : '245 MB'),
      progress: 0,
      status: 'downloading',
      speed: '12.4 MB/s',
      eta: '14s',
      timestamp: 'À l\'instant'
    };

    setDownloads(prev => [newDownload, ...prev]);
    setActiveTab('downloader');
    showNotification(`Téléchargement démarré : ${newDownload.title.substring(0, 35)}...`);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 25) + 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setDownloads(prev => prev.map(d => d.id === newDownload.id ? {
          ...d,
          progress: 100,
          status: 'completed',
          speed: '0 KB/s',
          eta: 'Terminé',
          downloadUrl: '#'
        } : d));
      } else {
        setDownloads(prev => prev.map(d => d.id === newDownload.id ? {
          ...d,
          progress: currentProgress,
          speed: `${(Math.random() * 8 + 6).toFixed(1)} MB/s`,
          eta: `${Math.max(1, Math.floor((100 - currentProgress) / 15))}s`
        } : d));
      }
    }, 600);
  };

  const handleBatchDownload = () => {
    if (!batchUrls.trim()) {
      showNotification('Veuillez entrer au moins une URL par ligne.');
      return;
    }
    setBatching(true);
    const lines = batchUrls.split('\n').filter(l => l.trim().length > 5);
    
    setTimeout(() => {
      setBatching(false);
      const newItems: DownloadItem[] = lines.map((line, idx) => ({
        id: `batch-${Date.now()}-${idx}`,
        url: line.trim(),
        platform: detectPlatform(line),
        title: `Lot Batch Média #${idx + 1} (${detectPlatform(line).toUpperCase()})`,
        thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
        duration: '5:42',
        author: 'ASSANE Batch Worker',
        quality: '1080p',
        format: selectedFormat,
        fileSize: '112 MB',
        progress: 100,
        status: 'completed',
        speed: '0 KB/s',
        eta: 'Terminé',
        timestamp: 'À l\'instant'
      }));

      setDownloads(prev => [...newItems, ...prev]);
      setBatchUrls('');
      setActiveTab('downloader');
      showNotification(`${newItems.length} fichiers téléchargés en mode lot avec succès !`);
    }, 1500);
  };

  const removeDownload = (id: string) => {
    setDownloads(prev => prev.filter(d => d.id !== id));
    showNotification('Élément supprimé de l\'historique.');
  };

  const clearAllDownloads = () => {
    setDownloads([]);
    showNotification('Historique vidé.');
  };

  const completedCount = downloads.filter(d => d.status === 'completed').length;
  const activeCount = downloads.filter(d => d.status === 'downloading').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-600 text-white px-5 py-3 rounded-2xl shadow-2xl border border-indigo-400/30 flex items-center space-x-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-indigo-200" />
          <span className="font-medium text-sm">{notification}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('downloader')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-2 ring-white/10">
              <CloudLightning className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                  ASSANE DOWNLOADER
                </span>
                <span className="text-[10px] uppercase tracking-widest font-extrabold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">
                  PRO SaaS
                </span>
              </div>
              <p className="text-xs text-slate-400">Convertisseur & Téléchargeur Universel Ultra-Rapide</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('downloader')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'downloader' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>Télécharger</span>
              {activeCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center animate-pulse">
                  {activeCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('batch')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'batch' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <ListVideo className="w-4 h-4" />
              <span>Mode Lot (Batch)</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'history' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Historique ({downloads.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('api')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'api' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>API & CLI</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Réglages</span>
            </button>
          </nav>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Moteurs 100% Opérationnels</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* DOWNLOADER TAB */}
        {activeTab === 'downloader' && (
          <div className="space-y-10">
            
            {/* Hero & Input Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-10">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
                <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-300 px-4 py-1.5 rounded-full text-xs font-semibold border border-indigo-500/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Supporte YouTube, TikTok, Instagram, SoundCloud, Facebook & 1000+ sites</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                  Téléchargez n'importe quelle vidéo <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    en 4K, 1080p ou MP3 instantanément.
                  </span>
                </h1>

                <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
                  Collez simplement le lien ci-dessous, sélectionnez votre qualité préférée et profitez d'une vitesse de téléchargement ultra-rapide sans publicité intrusive.
                </p>

                {/* Input Form */}
                <form onSubmit={handleAnalyze} className="mt-8">
                  <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-950/80 p-2.5 rounded-2xl border border-slate-700/80 shadow-2xl ring-4 ring-indigo-500/10">
                    <div className="flex items-center pl-3 w-full sm:w-auto">
                      <Globe className="w-5 h-5 text-indigo-400 mr-2 flex-shrink-0" />
                      <select 
                        value={selectedFormat}
                        onChange={(e: any) => setSelectedFormat(e.target.value)}
                        className="bg-transparent text-xs font-bold text-slate-300 focus:outline-none cursor-pointer pr-2"
                      >
                        <option value="mp4" className="bg-slate-900 text-white">Vidéo MP4</option>
                        <option value="mp3" className="bg-slate-900 text-white">Audio MP3</option>
                        <option value="webm" className="bg-slate-900 text-white">WebM HD</option>
                        <option value="m4a" className="bg-slate-900 text-white">M4A Hi-Fi</option>
                      </select>
                    </div>

                    <input 
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="Collez l'URL ici (ex: https://www.youtube.com/watch?v=...)"
                      className="flex-1 w-full bg-transparent px-3 py-3 text-slate-100 placeholder-slate-500 text-sm sm:text-base focus:outline-none"
                    />

                    <button 
                      type="submit"
                      disabled={isAnalyzing}
                      className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>Analyse en cours...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          <span>Analyser & Télécharger</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Quick Examples */}
                <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-xs text-slate-400 font-medium mr-1">Exemples rapides :</span>
                  {presetExamples.map((ex, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setUrlInput(ex.url);
                        showNotification(`Exemple chargé : ${ex.name}`);
                      }}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-300 transition-all"
                    >
                      <ex.icon className={`w-3.5 h-3.5 ${ex.color}`} />
                      <span>{ex.name}</span>
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Analyzed Result Card Modal / Preview Section */}
            {analyzedData && (
              <div className="rounded-3xl bg-slate-900 border border-indigo-500/40 p-6 sm:p-8 shadow-2xl relative animate-fadeIn">
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={() => setAnalyzedData(null)}
                    className="text-slate-400 hover:text-white text-xs bg-slate-800 px-3 py-1 rounded-lg"
                  >
                    Fermer
                  </button>
                </div>
                
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="relative w-full md:w-72 aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-700 group">
                    <img src={analyzedData.thumbnail} alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white">
                      {analyzedData.duration}
                    </div>
                  </div>

                  <div className="flex-1 space-y-4 w-full">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-indigo-500/20 text-indigo-300 uppercase tracking-wider border border-indigo-500/30">
                        {analyzedData.platform}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">Créateur : {analyzedData.author}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {analyzedData.title}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Qualité / Résolution :</label>
                        <select 
                          value={selectedQuality}
                          onChange={(e) => setSelectedQuality(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          {analyzedData.qualities.map((q: string, idx: number) => (
                            <option key={idx} value={q}>{q} ({analyzedData.fileSizes[q] || '150 MB'})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Format de sortie :</label>
                        <select 
                          value={selectedFormat}
                          onChange={(e: any) => setSelectedFormat(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="mp4">Vidéo MP4 (H.264 / AAC)</option>
                          <option value="mp3">Audio MP3 (320 kbps Hi-Fi)</option>
                          <option value="webm">Vidéo WebM (VP9)</option>
                          <option value="m4a">Audio M4A Lossless</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-3 flex items-center justify-end space-x-3">
                      <button 
                        onClick={() => startDownload()}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition-all"
                      >
                        <Download className="w-5 h-5" />
                        <span>Lancer le Téléchargement ({analyzedData.fileSizes[selectedQuality] || '245 MB'})</span>
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* Active / Recent Downloads Queue */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-bold text-white">File d'attente & Téléchargements récents</h3>
                  <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-full font-bold">
                    {downloads.length}
                  </span>
                </div>
                {downloads.length > 0 && (
                  <button 
                    onClick={clearAllDownloads}
                    className="text-xs text-rose-400 hover:text-rose-300 font-medium flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Effacer l'historique</span>
                  </button>
                )}
              </div>

              {downloads.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800/80 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                    <Download className="w-6 h-6" />
                  </div>
                  <p className="text-slate-300 font-medium text-sm">Aucun téléchargement en cours ou récent.</p>
                  <p className="text-slate-500 text-xs">Collez une URL ci-dessus pour commencer.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {downloads.map((item) => (
                    <div key={item.id} className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 sm:p-5 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-center space-x-4 w-full sm:w-auto">
                        <div className="w-20 sm:w-24 aspect-video rounded-xl overflow-hidden relative flex-shrink-0 bg-slate-950">
                          <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                          <span className="absolute bottom-1 right-1 text-[10px] bg-slate-950/80 px-1.5 py-0.5 rounded text-white font-bold">
                            {item.duration}
                          </span>
                        </div>
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                              {item.platform}
                            </span>
                            <span className="text-xs text-slate-400">{item.quality} • {item.format.toUpperCase()} • {item.fileSize}</span>
                            <span className="text-xs text-slate-500">• {item.timestamp}</span>
                          </div>
                          <h4 className="font-bold text-white text-sm sm:text-base truncate">{item.title}</h4>
                          
                          {/* Progress Bar */}
                          {item.status === 'downloading' && (
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-xs text-slate-400">
                                <span className="text-indigo-400 font-semibold">Téléchargement... {item.progress}%</span>
                                <span>{item.speed} • ETA: {item.eta}</span>
                              </div>
                              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300" style={{ width: `${item.progress}%` }}></div>
                              </div>
                            </div>
                          )}

                          {item.status === 'completed' && (
                            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold pt-1">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Téléchargé avec succès et prêt sur le disque</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                        {item.status === 'completed' && (
                          <button 
                            onClick={() => showNotification(`Fichier téléchargé : ${item.title}`)}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-indigo-600/30"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Enregistrer sur l'appareil</span>
                          </button>
                        )}
                        <button 
                          onClick={() => removeDownload(item.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 transition-colors"
                          title="Supprimer"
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
        )}

        {/* BATCH MODE TAB */}
        {activeTab === 'batch' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <ListVideo className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Mode Téléchargement par Lot (Batch)</h2>
                  <p className="text-slate-400 text-sm">Téléchargez des dizaines de vidéos ou de musiques simultanément en un seul clic.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Entrez vos URLs (une URL par ligne) :</label>
                  <textarea 
                    rows={8}
                    value={batchUrls}
                    onChange={(e) => setBatchUrls(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=...&#10;https://www.tiktok.com/@user/video/...&#10;https://soundcloud.com/artist/track..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Format global :</label>
                    <select 
                      value={selectedFormat}
                      onChange={(e: any) => setSelectedFormat(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none"
                    >
                      <option value="mp4">Vidéo MP4</option>
                      <option value="mp3">Audio MP3</option>
                      <option value="webm">WebM HD</option>
                      <option value="m4a">M4A Lossless</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5">Qualité globale :</label>
                    <select 
                      value={selectedQuality}
                      onChange={(e) => setSelectedQuality(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none"
                    >
                      <option value="1080p">1080p (Full HD)</option>
                      <option value="720p">720p (HD)</option>
                      <option value="4K">2160p (4K)</option>
                    </select>
                  </div>
                </div>

                <button 
                  onClick={handleBatchDownload}
                  disabled={batching}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-base shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                >
                  {batching ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Traitement du lot en cours...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      <span>Lancer le téléchargement groupé</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Historique Complet des Téléchargements</h2>
                <p className="text-slate-400 text-sm">Tous vos fichiers convertis et téléchargés avec ASSANE Downloader Pro.</p>
              </div>
              {downloads.length > 0 && (
                <button 
                  onClick={clearAllDownloads}
                  className="px-4 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 text-xs font-bold rounded-xl flex items-center space-x-1.5"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Tout supprimer</span>
                </button>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
              {downloads.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">
                  Aucun historique disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Titre & Média</th>
                        <th className="py-3 px-4">Plateforme</th>
                        <th className="py-3 px-4">Qualité / Format</th>
                        <th className="py-3 px-4">Taille</th>
                        <th className="py-3 px-4">Statut</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-sm">
                      {downloads.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-800/40">
                          <td className="py-4 px-4 font-medium text-white max-w-xs truncate">
                            {item.title}
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                              {item.platform}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-300">
                            {item.quality} / {item.format.toUpperCase()}
                          </td>
                          <td className="py-4 px-4 text-slate-400">
                            {item.fileSize}
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-emerald-400 font-semibold text-xs flex items-center space-x-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{item.status}</span>
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <button 
                              onClick={() => removeDownload(item.id)}
                              className="text-slate-400 hover:text-rose-400 p-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* API & CLI TAB */}
        {activeTab === 'api' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">ASSANE Downloader API & CLI</h2>
                  <p className="text-slate-400 text-sm">Intégrez notre moteur de téléchargement haute performance dans vos scripts et applications.</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Exemple d'utilisation avec cURL / REST API :</h3>
                <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-indigo-300 font-mono text-xs overflow-x-auto">
{`curl -X POST "https://api.assanedownloader.com/v1/extract" \\
  -H "Authorization: Bearer assane_live_token_983274923" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "format": "mp4", "quality": "1080p"}'`}
                </pre>

                <h3 className="text-lg font-bold text-white pt-4">Module Node.js / TypeScript :</h3>
                <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto">
{`import { AssaneDownloader } from '@assanetech/downloader-sdk';

const client = new AssaneDownloader({ apiKey: process.env.ASSANE_API_KEY });

async function run() {
  const stream = await client.download({
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    quality: '1080p',
    outputFormat: 'mp4'
  });
  console.log('Fichier prêt :', stream.downloadUrl);
}
run();`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Réglages et Préférences</h2>
                  <p className="text-slate-400 text-sm">Personnalisez le comportement des moteurs de téléchargement et de conversion.</p>
                </div>
              </div>

              <div className="space-y-4 divide-y divide-slate-800">
                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm">Mode Proxy Turbo Global</h4>
                    <p className="text-xs text-slate-400">Accélére les téléchargements via des serveurs relais haute vitesse.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm">Extraction Sous-titres Automatique</h4>
                    <p className="text-xs text-slate-400">Télécharge également les fichiers de sous-titres (SRT / VTT) si disponibles.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm">Notifications Sonores de Fin</h4>
                    <p className="text-xs text-slate-400">Joue un signal discret lorsque le téléchargement est terminé.</p>
                  </div>
                  <input type="checkbox" className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button 
                  onClick={() => showNotification('Réglages sauvegardés avec succès !')}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30"
                >
                  Sauvegarder les modifications
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/40 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white">ASSANE DOWNLOADER PRO</span>
            <span>© 2025 • Conçu par Assane Moussa Goudiaby</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Support Technique</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
