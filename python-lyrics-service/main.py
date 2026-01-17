"""
Microservice Python FastAPI pour récupérer des paroles via l'API Musixmatch

Ce service expose plusieurs routes :
- GET /health : Vérifier l'état du service  
- GET /search : Rechercher des chansons (retourne plusieurs résultats)
- GET /lyrics/{track_id} : Récupérer les paroles d'une chanson spécifique

Utilise la librairie musicxmatch_api pour simplifier les appels à l'API.
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import os
from dotenv import load_dotenv
import difflib

# Importer la librairie Musixmatch
try:
    from musicxmatch_api import MusixMatchAPI
    USE_LIBRARY = True
    print("✅ Librairie musicxmatch_api importée avec succès")
except ImportError:
    USE_LIBRARY = False
    print("⚠️  musicxmatch_api non installé")

# Charger les variables d'environnement depuis le fichier .env
load_dotenv()

# Initialiser l'application FastAPI
app = FastAPI(
    title="Lyrics Service",
    description="Microservice pour récupérer des paroles de chansons via Musixmatch",
    version="2.0.0"
)

# Configuration CORS pour permettre les requêtes depuis le frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En production, spécifier les origines autorisées
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Note: musicxmatch_api n'utilise pas de clé API explicite
# L'API utilise une signature générée automatiquement
# Initialiser le client Musixmatch
if USE_LIBRARY:
    musixmatch = MusixMatchAPI()
    print("✅ Client MusixMatchAPI initialisé")


def generate_search_suggestions(query: str, max_suggestions: int = 5) -> List[str]:
    """
    Génère des suggestions de recherche alternatives en testant avec l'API Musixmatch
    
    Args:
        query: La requête originale
        max_suggestions: Nombre maximum de suggestions
        
    Returns:
        Liste de suggestions qui donnent des résultats dans Musixmatch
    """
    suggestions = []
    tested_queries = set()
    
    # Liste d'artistes populaires pour suggestions
    popular_options = [
        "King Von", "Travis Scott", "Drake", "The Weeknd", "Post Malone",
        "Juice WRLD", "Lil Baby", "Roddy Ricch", "Pop Smoke", "XXXTentacion",
        "Lil Uzi Vert", "Gunna", "Future", "Young Thug", "Migos",
        "21 Savage", "Metro Boomin", "NBA YoungBoy", "Polo G", "Lil Durk",
        "DaBaby", "Playboi Carti", "Tyler The Creator", "Kendrick Lamar",
        "J. Cole", "Kanye West", "Eminem", "The Beatles"
    ]
    
    # 1. Essayer les corrections de fautes courantes d'abord
    query_lower = query.lower()
    common_typos = {
        'kong': 'king',
        'scot': 'scott',
        'weknd': 'weeknd',
        'drke': 'drake',
        'blng': 'bling',
        'hotlin': 'hotline',
    }
    
    corrected_query = query
    for typo, correct in common_typos.items():
        if typo in query_lower:
            corrected_query = query_lower.replace(typo, correct)
            break
    
    # 2. Trouver les correspondances proches
    candidates = [corrected_query] if corrected_query != query.lower() else []
    candidates.extend(difflib.get_close_matches(query, popular_options, n=10, cutoff=0.4))
    
    # 3. Tester chaque candidat avec l'API Musixmatch
    if USE_LIBRARY:
        for candidate in candidates:
            if len(suggestions) >= max_suggestions:
                break
            
            # Éviter de tester plusieurs fois la même requête
            candidate_lower = candidate.lower()
            if candidate_lower in tested_queries:
                continue
            tested_queries.add(candidate_lower)
            
            try:
                # Tester la recherche avec l'API
                result = musixmatch.search_tracks(track_query=candidate, page=1)
                
                if isinstance(result, dict) and 'message' in result:
                    body = result['message']['body']
                    if isinstance(body, dict):
                        track_list = body.get('track_list', [])
                        # Si on trouve au moins 1 résultat, c'est une bonne suggestion
                        if track_list and len(track_list) > 0:
                            suggestions.append(candidate)
                            print(f"  ✓ Suggestion validée : '{candidate}' ({len(track_list)} résultats)")
            except Exception as e:
                print(f"  ✗ Erreur test suggestion '{candidate}': {e}")
                continue
    
    return suggestions[:max_suggestions]


@app.get("/health")
async def health_check():
    """
    Route de santé pour vérifier que le service est opérationnel
    
    Returns:
        Dict contenant le statut du service
    """
    return {
        "status": "OK",
        "message": "Le service Python Lyrics est opérationnel",
        "service": "python-lyrics-service",
        "version": "2.0.0"
    }


@app.get("/search")
async def search_songs(
    artist: str = Query("", description="Nom de l'artiste (optionnel)"),
    track: str = Query("", description="Titre de la chanson (optionnel)"),
    limit: int = Query(10, description="Nombre maximum de résultats")
) -> Dict[str, Any]:
    """
    Recherche des chansons et retourne plusieurs résultats
    
    Args:
        artist: Nom de l'artiste
        track: Titre de la chanson
        limit: Nombre maximum de résultats
    
    Returns:
        Liste de chansons trouvées
    """
    try:
        # Validation
        if not artist and not track:
            raise HTTPException(
                status_code=400,
                detail="Au moins un paramètre 'artist' ou 'track' est requis"
            )
        
        print(f"🔍 Recherche : {artist or '(vide)'} - {track or '(vide)'}")
        
        if USE_LIBRARY:
            # Construire la requête
            query_parts = []
            if artist:
                query_parts.append(artist)
            if track:
                query_parts.append(track)
            query = " ".join(query_parts)
            
            search_result = musixmatch.search_tracks(track_query=query, page=1)
            
            if not search_result or "message" not in search_result:
                raise HTTPException(
                    status_code=500,
                    detail="Erreur lors de la recherche"
                )
            
            message = search_result.get("message", {})
            body = message.get("body", {})
            
            # Gérer le cas où body peut être une liste vide au lieu d'un dict
            if isinstance(body, list):
                track_list = []
            elif isinstance(body, dict):
                track_list = body.get("track_list", [])
            else:
                track_list = []
            
            if not track_list:
                # Générer des suggestions si aucun résultat
                original_query = " ".join([artist, track]).strip()
                suggestions = generate_search_suggestions(original_query, max_suggestions=5)
                
                print(f"⚠️  Aucun résultat, suggestions: {suggestions}")
                
                return {
                    "success": False,
                    "count": 0,
                    "songs": [],
                    "suggestions": suggestions,
                    "message": f"Aucune chanson trouvée pour '{original_query}'. Vouliez-vous dire ?"
                }
            
            # Extraire les informations avec le rating
            songs = []
            for item in track_list:
                # Gérer les deux formats possibles
                if isinstance(item, dict):
                    track_data = item.get("track", item)  # Si pas de clé "track", utiliser item directement
                else:
                    continue
                
                songs.append({
                    "track_id": track_data.get("track_id"),
                    "track_name": track_data.get("track_name", ""),
                    "artist_name": track_data.get("artist_name", ""),
                    "album_name": track_data.get("album_name", ""),
                    "has_lyrics": track_data.get("has_lyrics", 0) == 1,
                    "track_rating": track_data.get("track_rating", 0)
                })
            
            # Trier par popularité (rating décroissant = du plus connu au moins connu)
            songs.sort(key=lambda x: x["track_rating"], reverse=True)
            
            # Limiter le nombre de résultats après le tri
            songs = songs[:limit]
            
            print(f"✅ {len(songs)} chansons trouvées")
            
            return {
                "success": True,
                "count": len(songs),
                "songs": songs
            }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Erreur: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Erreur: {str(e)}"
        )


@app.get("/lyrics/{track_id}")
async def get_lyrics_by_id(
    track_id: int
) -> Dict[str, Any]:
    """
    Récupère les paroles d'une chanson par son ID
    
    Args:
        track_id: ID de la chanson
    
    Returns:
        Paroles formatées avec métadonnées
    """
    try:
        print(f"🔍 Paroles pour track_id: {track_id}")
        
        if USE_LIBRARY:
            # Récupérer les paroles
            lyrics_result = musixmatch.get_track_lyrics(track_id=track_id)
            
            if not lyrics_result or "message" not in lyrics_result:
                raise HTTPException(
                    status_code=404,
                    detail="Paroles non disponibles"
                )
            
            lyrics_message = lyrics_result.get("message", {})
            lyrics_body_obj = lyrics_message.get("body", {})
            
            # Gérer le cas où body peut être une liste vide au lieu d'un dict
            if isinstance(lyrics_body_obj, list):
                raise HTTPException(
                    status_code=404,
                    detail="Paroles non disponibles pour cette chanson"
                )
            
            lyrics_obj = lyrics_body_obj.get("lyrics", {})
            lyrics_text = lyrics_obj.get("lyrics_body", "")
            
            # Récupérer aussi les métadonnées de la chanson
            track_obj = lyrics_body_obj.get("track", {})
            artist_name = track_obj.get("artist_name", "Unknown")
            track_name = track_obj.get("track_name", "Unknown")
            
            if not lyrics_text:
                raise HTTPException(
                    status_code=404,
                    detail="Paroles vides"
                )
            
            # Découper par ligne et formater
            lines = lyrics_text.strip().split("\n")
            lyrics_array = []
            line_id = 1
            
            for line in lines:
                stripped_line = line.strip()
                if stripped_line and not stripped_line.startswith("***"):
                    lyrics_array.append({
                        "id": line_id,
                        "text": stripped_line
                    })
                    line_id += 1
            
            print(f"✅ {len(lyrics_array)} lignes")
            
            return {
                "success": True,
                "artist": artist_name,
                "track": track_name,
                "lyricCount": len(lyrics_array),
                "lyrics": lyrics_array
            }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Erreur: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Erreur: {str(e)}"
        )


# Point d'entrée
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
