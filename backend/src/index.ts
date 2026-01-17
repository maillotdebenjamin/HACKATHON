import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import cors from 'cors';
import axios from 'axios';
import { translateAndExplain } from './services/featherless';

// Charger les variables d'environnement
dotenv.config();

// URL du microservice Python
const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Activer CORS pour tous les domaines
app.use(express.json());

// Route de santé
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Le serveur est opérationnel',
    timestamp: new Date().toISOString()
  });
});

// Route pour récupérer les paroles (appelle le microservice Python)
app.get('/lyrics', async (req: Request, res: Response) => {
  try {
    const { artist, track } = req.query;

    console.log(`[BACKEND] 📥 Requête reçue: artist="${artist}", track="${track}"`);

    // Validation : au moins un paramètre doit être fourni
    if (!artist && !track) {
      console.log('[BACKEND] ❌ Aucun paramètre fourni');
      res.status(400).json({
        error: 'Paramètres manquants',
        message: 'Au moins un paramètre "artist" ou "track" est requis',
        example: '/lyrics?artist=The%20Beatles ou /lyrics?track=Help ou /lyrics?artist=The%20Beatles&track=Help'
      });
      return;
    }

    if ((artist && typeof artist !== 'string') || (track && typeof track !== 'string')) {
      console.log('[BACKEND] ❌ Paramètres invalides');
      res.status(400).json({
        error: 'Paramètres invalides',
        message: 'Les paramètres "artist" et "track" doivent être des chaînes de caractères'
      });
      return;
    }

    // Appeler le microservice Python
    console.log(`[BACKEND] 📤 Appel du microservice Python: ${PYTHON_SERVICE_URL}/lyrics`);
    try {
      const response = await axios.get(`${PYTHON_SERVICE_URL}/lyrics`, {
        params: {
          artist,
          track
        },
        timeout: 10000 // Timeout de 10 secondes
      });

      console.log(`[BACKEND] ✅ Réponse du Python reçue: ${response.data.lyrics?.length || 0} lignes`);
      // Retourner la réponse du microservice Python telle quelle
      res.status(200).json(response.data);

    } catch (pythonError) {
      // Gestion d'erreur spécifique au microservice Python
      if (axios.isAxiosError(pythonError)) {
        if (pythonError.code === 'ECONNREFUSED') {
          console.error('[BACKEND] ❌ Microservice Python inaccessible (ECONNREFUSED)');
          res.status(503).json({
            success: false,
            error: 'Service indisponible',
            message: 'Le microservice Python n\'est pas accessible. Assurez-vous qu\'il est démarré sur le port 8000.',
            details: 'Lancez le microservice avec: cd python-lyrics-service && uvicorn main:app --host 0.0.0.0 --port 8000'
          });
          return;
        }

        if (pythonError.code === 'ETIMEDOUT' || pythonError.code === 'ECONNABORTED') {
          console.error('[BACKEND] ❌ Timeout du microservice Python');
          res.status(504).json({
            success: false,
            error: 'Timeout',
            message: 'Le microservice Python n\'a pas répondu dans le délai imparti'
          });
          return;
        }

        if (pythonError.response) {
          // Le microservice a répondu avec une erreur
          console.error(`[BACKEND] ❌ Erreur du microservice Python: status=${pythonError.response.status}`);
          res.status(pythonError.response.status).json(pythonError.response.data);
          return;
        }
      }

      // Erreur inconnue
      console.error('[BACKEND] ❌ Erreur inconnue:', pythonError);
      throw pythonError;
    }

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('[BACKEND] ❌ Erreur générale:', message);
    
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des paroles',
      details: message
    });
  }
});

// Route pour rechercher des chansons (retourne plusieurs résultats)
app.get('/search', async (req: Request, res: Response) => {
  try {
    const { artist, track, limit } = req.query;

    console.log(`[BACKEND] 🔍 Recherche: artist="${artist}", track="${track}", limit="${limit}"`);

    // Validation
    if (!artist && !track) {
      console.log('[BACKEND] ❌ Aucun paramètre fourni');
      res.status(400).json({
        error: 'Paramètres manquants',
        message: 'Au moins un paramètre "artist" ou "track" est requis'
      });
      return;
    }

    // Appeler le microservice Python
    console.log(`[BACKEND] 📤 Appel du microservice Python: ${PYTHON_SERVICE_URL}/search`);
    try {
      const response = await axios.get(`${PYTHON_SERVICE_URL}/search`, {
        params: { artist, track, limit },
        timeout: 10000
      });

      console.log(`[BACKEND] ✅ ${response.data.count} chansons trouvées`);
      res.status(200).json(response.data);

    } catch (pythonError) {
      if (axios.isAxiosError(pythonError)) {
        if (pythonError.response) {
          console.error(`[BACKEND] ❌ Erreur Python: status=${pythonError.response.status}`);
          res.status(pythonError.response.status).json(pythonError.response.data);
          return;
        }
      }
      throw pythonError;
    }

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('[BACKEND] ❌ Erreur:', message);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la recherche',
      details: message
    });
  }
});

// Route pour récupérer les paroles par ID
app.get('/lyrics/:trackId', async (req: Request, res: Response) => {
  try {
    const { trackId } = req.params;

    console.log(`[BACKEND] 📥 Paroles demandées pour track_id=${trackId}`);

    // Validation
    if (!trackId || isNaN(Number(trackId))) {
      console.log('[BACKEND] ❌ ID invalide');
      res.status(400).json({
        error: 'Paramètre invalide',
        message: 'L\'ID de la chanson doit être un nombre'
      });
      return;
    }

    // Appeler le microservice Python
    console.log(`[BACKEND] 📤 Appel du microservice Python: ${PYTHON_SERVICE_URL}/lyrics/${trackId}`);
    try {
      const response = await axios.get(`${PYTHON_SERVICE_URL}/lyrics/${trackId}`, {
        timeout: 10000
      });

      console.log(`[BACKEND] ✅ ${response.data.lyricCount} lignes reçues`);
      res.status(200).json(response.data);

    } catch (pythonError) {
      if (axios.isAxiosError(pythonError)) {
        if (pythonError.response) {
          console.error(`[BACKEND] ❌ Erreur Python: status=${pythonError.response.status}`);
          res.status(pythonError.response.status).json(pythonError.response.data);
          return;
        }
      }
      throw pythonError;
    }

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('[BACKEND] ❌ Erreur:', message);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des paroles',
      details: message
    });
  }
});

// Route pour traduire et expliquer une phrase
app.post('/translate', async (req: Request, res: Response) => {
  try {
    const { phrase } = req.body;

    console.log(`[BACKEND] 📥 Traduction demandée: "${phrase?.substring(0, 50)}..."`);

    // Validation du paramètre
    if (!phrase) {
      console.log('[BACKEND] ❌ Paramètre phrase manquant');
      res.status(400).json({
        error: 'Paramètre manquant',
        message: 'Le paramètre "phrase" est requis dans le corps de la requête'
      });
      return;
    }

    if (typeof phrase !== 'string') {
      console.log('[BACKEND] ❌ Paramètre phrase invalide');
      res.status(400).json({
        error: 'Paramètre invalide',
        message: 'Le paramètre "phrase" doit être une chaîne de caractères'
      });
      return;
    }

    if (phrase.trim().length === 0) {
      console.log('[BACKEND] ❌ Paramètre phrase vide');
      res.status(400).json({
        error: 'Paramètre vide',
        message: 'Le paramètre "phrase" ne peut pas être vide'
      });
      return;
    }

    // Appeler le service Featherless AI
    console.log('[BACKEND] 📤 Appel du service Featherless AI');
    const result = await translateAndExplain(phrase);

    console.log('[BACKEND] ✅ Traduction terminée');
    res.status(200).json({
      translation: result.translation,
      explanation: result.explanation
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue';
    
    res.status(500).json({
      error: 'Erreur lors de la traduction',
      details: message
    });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📋 Route santé: http://localhost:${PORT}/health`);
});
