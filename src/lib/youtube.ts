/**
 * Utility functions for YouTube URL processing
 */

/**
 * Extract video ID from various YouTube URL formats including Shorts
 */
export function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/, // Support for YouTube Shorts
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
}

/**
 * Convert YouTube URL to embed format
 */
export function getEmbedUrl(url: string): string | null {
  const videoId = extractVideoId(url);
  if (!videoId) {
    return null;
  }
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
}

/**
 * Validate if URL is a valid YouTube URL including Shorts
 */
export function isValidYouTubeUrl(url: string): boolean {
  return extractVideoId(url) !== null;
}