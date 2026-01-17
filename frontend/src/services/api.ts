import type { LyricsResponse, TranslationResponse, SearchResponse } from '../types';

const API_BASE_URL = 'http://localhost:3001';

export const api = {
  /**
   * Recherche des chansons (retourne plusieurs résultats)
   */
  async searchSongs(artist: string, track: string, limit: number = 10): Promise<SearchResponse> {
    console.log(`[FRONTEND] 🔍 Recherche: artist="${artist}", track="${track}"`);
    
    const params = new URLSearchParams();
    if (artist) params.append('artist', artist);
    if (track) params.append('track', track);
    params.append('limit', limit.toString());

    const url = `${API_BASE_URL}/search?${params}`;
    console.log(`[FRONTEND] 🌐 URL: ${url}`);
    
    const response = await fetch(url);
    console.log(`[FRONTEND] 📥 Réponse reçue: status=${response.status}`);
    
    if (!response.ok) {
      const error = await response.json();
      console.error(`[FRONTEND] ❌ Erreur:`, error);
      throw new Error(error.detail || error.message || error.details || 'Erreur lors de la recherche');
    }

    const data = await response.json();
    console.log(`[FRONTEND] ✅ ${data.count} chansons trouvées`);
    return data;
  },

  /**
   * Récupère les paroles d'une chanson par son ID
   */
  async getLyricsById(trackId: number): Promise<LyricsResponse> {
    console.log(`[FRONTEND] 📤 Paroles demandées pour track_id=${trackId}`);
    
    const url = `${API_BASE_URL}/lyrics/${trackId}`;
    console.log(`[FRONTEND] 🌐 URL: ${url}`);
    
    const response = await fetch(url);
    console.log(`[FRONTEND] 📥 Réponse reçue: status=${response.status}`);
    
    if (!response.ok) {
      const error = await response.json();
      console.error(`[FRONTEND] ❌ Erreur:`, error);
      throw new Error(error.detail || error.message || error.details || 'Erreur lors de la récupération des paroles');
    }

    const data = await response.json();
    console.log(`[FRONTEND] ✅ Paroles reçues: ${data.lyrics?.length || 0} lignes`);
    return data;
  },

  /**
   * Récupère les paroles d'une chanson (ancienne méthode, garde pour compatibilité)
   */
  async getLyrics(artist: string, track: string): Promise<LyricsResponse> {
    console.log(`[FRONTEND] 📤 Envoi de la requête: artist="${artist}", track="${track}"`);
    
    const params = new URLSearchParams({
      artist,
      track
    });

    const url = `${API_BASE_URL}/lyrics?${params}`;
    console.log(`[FRONTEND] 🌐 URL: ${url}`);
    
    const response = await fetch(url);
    console.log(`[FRONTEND] 📥 Réponse reçue: status=${response.status}`);
    
    if (!response.ok) {
      const error = await response.json();
      console.error(`[FRONTEND] ❌ Erreur:`, error);
      throw new Error(error.detail || error.message || error.details || 'Erreur lors de la récupération des paroles');
    }

    const data = await response.json();
    console.log(`[FRONTEND] ✅ Paroles reçues: ${data.lyrics?.length || 0} lignes`);
    return data;
  },

  /**
   * Traduit et explique une phrase
   */
  async translatePhrase(phrase: string): Promise<TranslationResponse> {
    console.log(`[FRONTEND] 📤 Traduction demandée: "${phrase}"`);
    
    const response = await fetch(`${API_BASE_URL}/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phrase })
    });

    console.log(`[FRONTEND] 📥 Traduction reçue: status=${response.status}`);

    if (!response.ok) {
      const error = await response.json();
      console.error(`[FRONTEND] ❌ Erreur traduction:`, error);
      throw new Error(error.message || error.details || 'Erreur lors de la traduction');
    }

    const data = await response.json();
    console.log(`[FRONTEND] ✅ Traduction OK`);
    return data;
  }
};
