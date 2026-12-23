import { MediaInfo, PlatformType } from '../types';

export const SAMPLE_MEDIA: Record<string, MediaInfo> = {
  'youtube': {
    id: 'yt-01',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    platform: 'youtube',
    title: 'Cyberpunk 2077 - Official Cinematic 4K Trailer Remastered',
    duration: '4:15',
    author: 'CD PROJEKT RED',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    views: '24.5M vues',
    uploadDate: 'Il y a 2 semaines',
    formats: {
      video: [
        { id: 'v-4k', quality: '4K Ultra HD', resolution: '3840x2160', ext: 'mp4', size: '1.45 Go', fps: 60, codec: 'AV1' },
        { id: 'v-1080', quality: '1080p Full HD', resolution: '1920x1080', ext: 'mp4', size: '385 Mo', fps: 60, codec: 'H.264' },
        { id: 'v-720', quality: '720p HD', resolution: '1280x720', ext: 'mp4', size: '180 Mo', fps: 30, codec: 'H.264' },
        { id: 'v-480', quality: '480p SD', resolution: '854x480', ext: 'webm', size: '95 Mo', fps: 30, codec: 'VP9' },
      ],
      audio: [
        { id: 'a-320', quality: 'MP3 Haute Qualité', resolution: '320 kbps', ext: 'mp3', size: '9.8 Mo' },
        { id: 'a-128', quality: 'MP3 Standard', resolution: '128 kbps', ext: 'mp3', size: '3.9 Mo' },
        { id: 'a-wav', quality: 'WAV Lossless', resolution: '1411 kbps', ext: 'wav', size: '42.5 Mo' },
      ],
      image: [
        { id: 'img-max', quality: 'Miniature Maximum (MaxRes)', resolution: '1280x720', ext: 'jpg', size: '240 Ko' },
        { id: 'img-hq', quality: 'Miniature Haute (HQ)', resolution: '640x480', ext: 'jpg', size: '110 Ko' },
      ]
    }
  },
  'tiktok': {
    id: 'tk-01',
    url: 'https://www.tiktok.com/@developer/video/731234567890',
    platform: 'tiktok',
    title: 'Coding secrets that will save you 100+ hours 💻🔥 #programming #tech',
    duration: '0:58',
    author: '@assane_dev',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    views: '1.2M vues',
    uploadDate: 'Il y a 3 jours',
    formats: {
      video: [
        { id: 'tk-hd', quality: 'Original HD (Sans Filigrane)', resolution: '1080x1920', ext: 'mp4', size: '24.5 Mo', fps: 60 },
        { id: 'tk-sd', quality: 'Standard (Sans Filigrane)', resolution: '720x1280', ext: 'mp4', size: '12.1 Mo', fps: 30 },
      ],
      audio: [
        { id: 'tk-mp3', quality: 'Audio Original TikTok', resolution: '192 kbps', ext: 'mp3', size: '1.4 Mo' },
      ],
      image: [
        { id: 'tk-cover', quality: 'Cover Vidéo HD', resolution: '1080x1920', ext: 'jpg', size: '320 Ko' }
      ]
    }
  },
  'instagram': {
    id: 'ig-01',
    url: 'https://www.instagram.com/reel/C3xYz12345/',
    platform: 'instagram',
    title: 'Sunset vibes in Santorini 🌅✨ Architectural paradise',
    duration: '0:45',
    author: '@travel_dreams',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&auto=format&fit=crop&q=80',
    views: '450K vues',
    uploadDate: 'Hier',
    formats: {
      video: [
        { id: 'ig-1080', quality: 'Reel 1080p HD', resolution: '1080x1350', ext: 'mp4', size: '32.4 Mo', fps: 30 },
      ],
      audio: [
        { id: 'ig-audio', quality: 'Audio Reel MP3', resolution: '256 kbps', ext: 'mp3', size: '1.8 Mo' },
      ],
      image: [
        { id: 'ig-img', quality: 'Photo Originale Instagram', resolution: '1440x1800', ext: 'jpg', size: '1.2 Mo' }
      ]
    }
  },
  'twitter': {
    id: 'tw-01',
    url: 'https://twitter.com/NASA/status/175000000000',
    platform: 'twitter',
    title: 'Stunning view of planet Earth captured from the International Space Station 🛰️🌍',
    duration: '1:20',
    author: '@NASA',
    authorAvatar: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    views: '3.8M vues',
    uploadDate: 'Il y a 5 jours',
    formats: {
      video: [
        { id: 'tw-1080', quality: '1080p HD', resolution: '1920x1080', ext: 'mp4', size: '41.2 Mo', fps: 30 },
        { id: 'tw-720', quality: '720p HD', resolution: '1280x720', ext: 'mp4', size: '19.8 Mo', fps: 30 },
      ],
      audio: [
        { id: 'tw-mp3', quality: 'Audio MP3', resolution: '128 kbps', ext: 'mp3', size: '1.1 Mo' },
      ],
      image: [
        { id: 'tw-img', quality: 'Poster HD', resolution: '1920x1080', ext: 'jpg', size: '650 Ko' }
      ]
    }
  },
  'pinterest': {
    id: 'pin-01',
    url: 'https://pinterest.com/pin/1234567890/',
    platform: 'pinterest',
    title: 'Minimalist Interior Design Ideas & Aesthetic Living Room Decor',
    author: '@DesignDaily',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80',
    uploadDate: 'Il y a 1 semaine',
    formats: {
      video: [],
      audio: [],
      image: [
        { id: 'pin-uhd', quality: 'UHD Original Image', resolution: '2560x3840', ext: 'jpg', size: '3.4 Mo' },
        { id: 'pin-webp', quality: 'WebP Optimisé', resolution: '1280x1920', ext: 'webp', size: '480 Ko' }
      ]
    }
  }
};

export const detectPlatform = (url: string): PlatformType => {
  const lower = url.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('instagram.com') || lower.includes('instagr.am')) return 'instagram';
  if (lower.includes('twitter.com') || lower.includes('x.com')) return 'twitter';
  if (lower.includes('pinterest.com') || lower.includes('pin.it')) return 'pinterest';
  if (lower.endsWith('.mp4') || lower.endsWith('.jpg') || lower.endsWith('.png') || lower.endsWith('.webp')) return 'direct';
  if (lower.length > 5) return 'youtube'; // Default mock for test
  return 'unknown';
};

export const generateMockMedia = (url: string): MediaInfo => {
  const platform = detectPlatform(url);
  if (SAMPLE_MEDIA[platform]) {
    return {
      ...SAMPLE_MEDIA[platform],
      url: url
    };
  }
  // Generic fallback
  return {
    id: 'gen-' + Math.random().toString(36).substring(7),
    url,
    platform: platform === 'unknown' ? 'youtube' : platform,
    title: 'Média extrait de ' + url,
    duration: '2:30',
    author: 'Auteur Inconnu',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    views: '89K vues',
    uploadDate: 'Récemment',
    formats: {
      video: [
        { id: 'f-1080', quality: '1080p HD', resolution: '1920x1080', ext: 'mp4', size: '45 Mo', fps: 30 },
        { id: 'f-720', quality: '720p HD', resolution: '1280x720', ext: 'mp4', size: '20 Mo', fps: 30 }
      ],
      audio: [
        { id: 'fa-320', quality: 'MP3 320kbps', resolution: '320 kbps', ext: 'mp3', size: '5.2 Mo' }
      ],
      image: [
        { id: 'fi-hd', quality: 'Image HD Originale', resolution: '1920x1080', ext: 'jpg', size: '1.1 Mo' }
      ]
    }
  };
};
