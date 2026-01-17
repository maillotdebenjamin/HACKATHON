import { useState, type FormEvent } from 'react';
import './SearchForm.css';

interface SearchFormProps {
  onSearch: (artist: string, track: string) => void;
  isLoading: boolean;
}

export const SearchForm = ({ onSearch, isLoading }: SearchFormProps) => {
  const [artist, setArtist] = useState('');
  const [track, setTrack] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Au moins un des deux champs doit être rempli
    if (artist.trim() || track.trim()) {
      onSearch(artist.trim(), track.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <h1>🎵 Lyrics Translator</h1>
      <p className="subtitle">Recherchez une chanson par artiste et/ou titre</p>
      
      <div className="form-group">
        <label htmlFor="artist">Artiste <span className="optional">(optionnel)</span></label>
        <input
          id="artist"
          type="text"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          placeholder="Ex: The Beatles"
          disabled={isLoading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="track">Titre de la chanson <span className="optional">(optionnel)</span></label>
        <input
          id="track"
          type="text"
          value={track}
          onChange={(e) => setTrack(e.target.value)}
          placeholder="Ex: Help"
          disabled={isLoading}
        />
      </div>

      <button type="submit" disabled={isLoading || (!artist.trim() && !track.trim())}>
        {isLoading ? '🔍 Recherche...' : '🔍 Rechercher'}
      </button>
    </form>
  );
};
