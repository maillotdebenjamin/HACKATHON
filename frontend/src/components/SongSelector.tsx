import React from 'react';
import type { Song } from '../types';

interface SongSelectorProps {
  songs: Song[];
  onSelect: (trackId: number) => void;
  loading?: boolean;
}

export const SongSelector: React.FC<SongSelectorProps> = ({ songs, onSelect, loading }) => {
  if (loading) {
    return (
      <div className="song-selector">
        <h3>Chargement des résultats...</h3>
      </div>
    );
  }

  if (songs.length === 0) {
    return null;
  }

  return (
    <div className="song-selector">
      <h3>Sélectionnez une chanson ({songs.length} résultat{songs.length > 1 ? 's' : ''}) :</h3>
      <div className="songs-list">
        {songs.map((song) => (
          <div
            key={song.track_id}
            className={`song-item ${!song.has_lyrics ? 'no-lyrics-item' : ''}`}
            onClick={() => song.has_lyrics && onSelect(song.track_id)}
            style={{ cursor: song.has_lyrics ? 'pointer' : 'not-allowed', opacity: song.has_lyrics ? 1 : 0.6 }}
          >
            <div className="song-info">
              <div className="song-title">{song.track_name}</div>
              <div className="song-artist">{song.artist_name}</div>
              {song.album_name && (
                <div className="song-album">{song.album_name}</div>
              )}
            </div>
            <div className="song-status">
              <div className="song-rating">⭐ {song.track_rating}</div>
              {song.has_lyrics ? (
                <span className="has-lyrics">✓ Paroles disponibles</span>
              ) : (
                <span className="no-lyrics">✗ Pas de paroles</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
