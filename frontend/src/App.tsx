import { useState } from 'react';
import { SearchForm } from './components/SearchForm';
import { SongSelector } from './components/SongSelector';
import { SearchSuggestions } from './components/SearchSuggestions';
import { TranslationPanel } from './components/TranslationPanel';
import { api } from './services/api';
import type { Lyric, Song } from './types';
import './App.css';

function LyricsLabApp() {
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [suggestions, setSuggestions] = useState<{ message: string; list: string[] } | null>(null);
  const [lyrics, setLyrics] = useState<Lyric[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchInfo, setSearchInfo] = useState<{ artist: string; track: string } | null>(null);
  const [lastSearch, setLastSearch] = useState<{ artist: string; track: string }>({ artist: '', track: '' });
  
  // États pour la traduction
  const [selectedLyric, setSelectedLyric] = useState<Lyric | null>(null);
  const [translation, setTranslation] = useState<{ translation: string; explanation: string } | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  const handleSearch = async (artist: string, track: string) => {
    console.log(`[APP] 🔍 Recherche lancée: "${artist}" - "${track}"`);
    setIsLoading(true);
    setError(null);
    setSearchResults([]);
    setSuggestions(null);
    setLyrics([]);
    setSearchInfo(null);
    setSelectedLyric(null);
    setTranslation(null);
    setLastSearch({ artist, track });

    try {
      const response = await api.searchSongs(artist, track, 10);
      
      if (!response.success && response.suggestions && response.suggestions.length > 0) {
        // Afficher les suggestions
        console.log(`[APP] 💡 Suggestions:`, response.suggestions);
        setSuggestions({
          message: response.message || 'Vouliez-vous dire ?',
          list: response.suggestions
        });
      } else {
        console.log(`[APP] ✅ ${response.count} chansons trouvées`);
        setSearchResults(response.songs);
        
        // Si une seule chanson, la sélectionner automatiquement
        if (response.songs.length === 1) {
          await handleSongSelect(response.songs[0].track_id);
        }
      }
    } catch (err) {
      console.error(`[APP] ❌ Erreur:`, err);
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionSelect = (suggestion: string) => {
    console.log(`[APP] 💡 Suggestion sélectionnée: "${suggestion}"`);
    // Relancer la recherche avec la suggestion
    // Si on cherchait un artiste, utiliser la suggestion comme artiste
    if (lastSearch.artist) {
      handleSearch(suggestion, lastSearch.track);
    } else {
      // Si on cherchait un titre, utiliser la suggestion comme titre
      handleSearch(lastSearch.artist, suggestion);
    }
  };

  const handleSongSelect = async (trackId: number) => {
    console.log(`[APP] 🎵 Chanson sélectionnée: ${trackId}`);
    setIsLoading(true);
    setError(null);
    setLyrics([]);
    setSearchInfo(null);

    try {
      const response = await api.getLyricsById(trackId);
      console.log(`[APP] ✅ Paroles reçues et affichées`);
      setLyrics(response.lyrics);
      setSearchInfo({ artist: response.artist, track: response.track });
      setSearchResults([]); // Masquer la liste de sélection
    } catch (err) {
      console.error(`[APP] ❌ Erreur:`, err);
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue';
      
      // Message plus clair si les paroles ne sont pas disponibles
      if (errorMessage.includes('non disponibles')) {
        setError('😔 Désolé, les paroles de cette chanson ne sont pas disponibles. Essayez une autre chanson.');
      } else {
        setError(errorMessage);
      }
      
      // Réafficher la liste des chansons pour permettre un autre choix
      // (les searchResults sont déjà dans l'état)
    } finally {
      setIsLoading(false);
    }
  };

  const handleLineClick = async (lyric: Lyric) => {
    if (isTranslating) return; // Empêcher les clics multiples

    console.log(`[APP] 👆 Ligne cliquée: "${lyric.text}"`);
    setSelectedLyric(lyric);
    setTranslation(null);
    setTranslationError(null);
    setIsTranslating(true);

    try {
      const response = await api.translatePhrase(lyric.text);
      console.log(`[APP] ✅ Traduction affichée`);
      setTranslation(response);
    } catch (err) {
      console.error(`[APP] ❌ Erreur traduction:`, err);
      setTranslationError(err instanceof Error ? err.message : 'Erreur lors de la traduction');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCloseTranslation = () => {
    setSelectedLyric(null);
    setTranslation(null);
    setTranslationError(null);
  };

  return (
    <div className="app">
      <div className="container">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
          </div>
        )}

        {/* Suggestions de recherche */}
        {suggestions && (
          <SearchSuggestions
            message={suggestions.message}
            suggestions={suggestions.list}
            onSelectSuggestion={handleSuggestionSelect}
          />
        )}

        {/* Liste de sélection des chansons */}
        {searchResults.length > 0 && (
          <SongSelector
            songs={searchResults}
            onSelect={handleSongSelect}
            loading={isLoading}
          />
        )}

        {/* Paroles */}
        {searchInfo && lyrics.length > 0 && (
          <div className="lyrics-container">
            <div className="lyrics-header">
              <h2>{searchInfo.track}</h2>
              <p className="artist-name">{searchInfo.artist}</p>
              <p className="lyrics-count">{lyrics.length} lignes</p>
              <p className="hint">💡 Cliquez sur une ligne pour voir sa traduction</p>
            </div>

            <div className="lyrics-list">
              {lyrics.map((lyric) => (
                <div
                  key={lyric.id}
                  className={`lyric-line ${selectedLyric?.id === lyric.id ? 'selected' : ''} ${isTranslating && selectedLyric?.id === lyric.id ? 'loading' : ''}`}
                  onClick={() => handleLineClick(lyric)}
                >
                  <span className="line-number">{lyric.id}</span>
                  <span className="line-text">{lyric.text}</span>
                  {isTranslating && selectedLyric?.id === lyric.id && (
                    <span className="loader">⏳</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Panneau de traduction */}
      {translation && selectedLyric && (
        <TranslationPanel
          translation={translation.translation}
          explanation={translation.explanation}
          originalText={selectedLyric.text}
          onClose={handleCloseTranslation}
        />
      )}

      {/* Erreur de traduction */}
      {translationError && (
        <div className="translation-error">
          <p>❌ {translationError}</p>
          <button onClick={handleCloseTranslation}>Fermer</button>
        </div>
      )}
    </div>
  );
}

export default LyricsLabApp;
