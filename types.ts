
export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string; // e.g. "4:32"
  thumbnail: string;
  url: string;
  source: 'YouTube' | 'YouTube Music' | 'Playlist';
  isAI: boolean;
  publishedAt?: string;
}

export interface SearchFilters {
  minDuration: number;
  maxDuration: number;
  searchAIOnly: boolean;
  searchHistory: boolean;
  searchPlaylists: boolean;
  isYouTubeConnected: boolean;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}
