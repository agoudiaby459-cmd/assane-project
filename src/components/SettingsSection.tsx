import React from 'react';
import { Settings as SettingsIcon, Folder, Shield, Bell, Check } from 'lucide-react';
import { Settings } from '../types';

interface SettingsSectionProps {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ settings, setSettings }) => {
  const [saved, setSaved] = React.useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-900 flex items-center justify-center border border-white/10">
            <SettingsIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Paramètres de l'Application</h3>
            <p className="text-xs text-slate-400">Personnalisez vos préférences de téléchargement et dossiers par défaut</p>
          </div>
        </div>

        {/* Form Options */}
        <div className="space-y-6">
          
          {/* Default Folder */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Folder className="w-4 h-4 text-blue-400" /> Dossier de téléchargement par défaut
            </label>
            <input 
              type="text" 
              value={settings.defaultFolder}
              onChange={(e) => setSettings({...settings, defaultFolder: e.target.value})}
              className="w-full rounded-2xl glass-input p-3 text-sm text-white font-mono focus:outline-none"
            />
          </div>

          {/* Default Video Quality */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Qualité Vidéo par Défaut</label>
              <select
                value={settings.defaultVideoQuality}
                onChange={(e) => setSettings({...settings, defaultVideoQuality: e.target.value})}
                className="w-full rounded-2xl glass-input p-3 text-sm text-white focus:outline-none bg-slate-900 border border-white/10"
              >
                <option value="4K">4K Ultra HD (Maximum)</option>
                <option value="1080p">1080p Full HD (Recommandé)</option>
                <option value="720p">720p HD</option>
                <option value="480p">480p SD</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Format Audio par Défaut</label>
              <select
                value={settings.defaultAudioFormat}
                onChange={(e) => setSettings({...settings, defaultAudioFormat: e.target.value})}
                className="w-full rounded-2xl glass-input p-3 text-sm text-white focus:outline-none bg-slate-900 border border-white/10"
              >
                <option value="320kbps">MP3 Haute Qualité (320 kbps)</option>
                <option value="128kbps">MP3 Standard (128 kbps)</option>
                <option value="WAV">WAV Lossless</option>
              </select>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-4 pt-2">
            <label className="flex items-center justify-between p-4 rounded-2xl glass-input border border-white/5 cursor-pointer hover:border-white/20 transition">
              <div className="space-y-0.5">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" /> Suppression automatique des filigranes
                </span>
                <p className="text-xs text-slate-400">Tente de nettoyer les logos TikTok / Instagram sur les vidéos récupérées</p>
              </div>
              <input 
                type="checkbox" 
                checked={settings.watermarkRemoval}
                onChange={(e) => setSettings({...settings, watermarkRemoval: e.target.checked})}
                className="w-5 h-5 rounded border-slate-700 text-blue-600 focus:ring-blue-500 bg-slate-900"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl glass-input border border-white/5 cursor-pointer hover:border-white/20 transition">
              <div className="space-y-0.5">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <Bell className="w-4 h-4 text-purple-400" /> Notifications de fin de téléchargement
                </span>
                <p className="text-xs text-slate-400">Afficher une notification système lorsque le fichier est prêt</p>
              </div>
              <input 
                type="checkbox" 
                checked={settings.notifications}
                onChange={(e) => setSettings({...settings, notifications: e.target.checked})}
                className="w-5 h-5 rounded border-slate-700 text-blue-600 focus:ring-blue-500 bg-slate-900"
              />
            </label>
          </div>

        </div>

        {/* Footer Action */}
        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-white shadow-xl transition ${
              saved ? 'bg-emerald-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500'
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Paramètres Enregistrés !</span>
              </>
            ) : (
              <span>Enregistrer les modifications</span>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
