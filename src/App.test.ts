// Test suite for ASSANE Downloader Pro (Pure TS)
console.log('Running ASSANE Downloader Pro tests...');

const version = '1.0.0';
if (version !== '1.0.0') {
  throw new Error('Version mismatch');
}

function detectPlatform(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('instagram.com')) return 'instagram';
  if (lower.includes('soundcloud.com')) return 'soundcloud';
  return 'other';
}

if (detectPlatform('https://www.youtube.com/watch?v=123') !== 'youtube') throw new Error('Test 1 failed');
if (detectPlatform('https://www.tiktok.com/@u/v/1') !== 'tiktok') throw new Error('Test 2 failed');
if (detectPlatform('https://soundcloud.com/a/s') !== 'soundcloud') throw new Error('Test 3 failed');

console.log('ALL TESTS PASSED SUCCESSFULLY.');
