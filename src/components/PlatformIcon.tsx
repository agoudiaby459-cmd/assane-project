import React from 'react';
import { 
  Video, 
  Camera, 
  MessageSquare, 
  Image as ImageIcon, 
  Globe, 
  HelpCircle,
  PlaySquare
} from 'lucide-react';
import { PlatformType } from '../types';

export const PlatformIcon: React.FC<{ platform: PlatformType; className?: string }> = ({ platform, className = "w-5 h-5" }) => {
  switch (platform) {
    case 'youtube':
      return <PlaySquare className={`${className} text-red-500`} />;
    case 'tiktok':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
        </svg>
      );
    case 'instagram':
      return <Camera className={`${className} text-pink-500`} />;
    case 'twitter':
      return <MessageSquare className={`${className} text-sky-400`} />;
    case 'pinterest':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0a12 12 0 0 0-4.37 23.17c-.12-.98-.23-2.48.05-3.55l.85-3.63s-.22-.44-.22-1.09c0-1.02.59-1.78 1.33-1.78.63 0 .93.47.93 1.04 0 .63-.4 1.58-.6 2.46-.17.74.37 1.35 1.1 1.35 1.32 0 2.34-1.39 2.34-3.4 0-1.78-1.28-3.03-3.11-3.03-2.12 0-3.37 1.59-3.37 3.24 0 .64.25 1.33.56 1.7.06.08.07.15.05.23l-.21.87c-.03.14-.11.17-.25.1-1-.47-1.63-1.93-1.63-3.11 0-2.53 1.84-4.85 5.31-4.85 2.79 0 4.96 1.99 4.96 4.65 0 2.78-1.75 5.02-4.18 5.02-.82 0-1.59-.42-1.85-.92l-.5 1.91c-.18.7-.68 1.58-1.02 2.12A12 12 0 1 0 12 0z"/>
        </svg>
      );
    case 'direct':
      return <Globe className={`${className} text-emerald-400`} />;
    default:
      return <Video className={`${className} text-blue-400`} />;
  }
};

export const formatPlatformName = (platform: PlatformType): string => {
  switch (platform) {
    case 'youtube': return 'YouTube';
    case 'tiktok': return 'TikTok';
    case 'instagram': return 'Instagram';
    case 'twitter': return 'X / Twitter';
    case 'pinterest': return 'Pinterest';
    case 'direct': return 'Lien Direct';
    default: return 'Plateforme Web';
  }
};
