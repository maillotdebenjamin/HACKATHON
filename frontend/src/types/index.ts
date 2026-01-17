export interface Lyric {
  id: number;
  text: string;
}

export interface LyricsResponse {
  success: boolean;
  artist: string;
  track: string;
  lyricCount: number;
  lyrics: Lyric[];
}

export interface Song {
  track_id: number;
  track_name: string;
  artist_name: string;
  album_name: string;
  has_lyrics: boolean;
  track_rating: number;
}

export interface SearchResponse {
  success: boolean;
  count: number;
  songs: Song[];
  suggestions?: string[];
  message?: string;
}

export interface TranslationResponse {
  translation: string;
  explanation: string;
}

export interface ErrorResponse {
  error: string;
  message?: string;
  details?: string;
}
