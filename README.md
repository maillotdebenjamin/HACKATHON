# 🎵 Lyrics Translator

Application web complète permettant de rechercher des paroles de chansons, sélectionner parmi plusieurs résultats, et obtenir leur traduction en français avec explication contextuelle générée par IA.

![Status](https://img.shields.io/badge/status-complete-success)
![Backend](https://img.shields.io/badge/backend-Node.js%20%2B%20Python-green)
![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20TypeScript-blue)
![Microservices](https://img.shields.io/badge/architecture-microservices-orange)

---

## 📋 Table des matières

1. [Fonctionnalités](#-fonctionnalités)
2. [Technologies utilisées](#-technologies-utilisées)
3. [Prérequis](#-prérequis)
4. [Installation](#-installation)
5. [Configuration](#-configuration)
6. [Démarrage](#-démarrage)
7. [Utilisation](#-utilisation)
8. [Architecture](#-architecture)
9. [API Endpoints](#-api-endpoints)
10. [Documentation](#-documentation)
11. [Dépannage](#-dépannage)

---

## ✨ Fonctionnalités

- ✅ **Recherche de chansons** : Rechercher par artiste et/ou titre avec résultats multiples
- ✅ **Sélection intelligente** : Choisir parmi plusieurs chansons triées par popularité
- ✅ **Suggestions de recherche** : Corrections automatiques de fautes de frappe validées par l'API
- ✅ **Affichage des paroles** : Visualisation ligne par ligne avec numérotation
- ✅ **Traduction interactive** : Cliquer sur une ligne pour obtenir sa traduction en français
- ✅ **Explication contextuelle** : Comprendre le sens de chaque ligne grâce à l'IA (Groq)
- ✅ **Gestion d'erreurs** : Messages clairs pour les chansons sans paroles disponibles
- ✅ **Interface moderne** : Design responsive avec animations fluides
- ✅ **Architecture microservices** : Backend Node.js + Microservice Python pour les paroles

---

## 🛠 Technologies utilisées

### Backend Node.js
- **Node.js** + **TypeScript** - Runtime et typage
- **Express** - Framework web
- **Axios** - Client HTTP pour communication avec microservice Python
- **CORS** - Gestion des requêtes cross-origin
- **dotenv** - Variables d'environnement

### Microservice Python
- **FastAPI** - Framework web moderne et rapide
- **Uvicorn** - Serveur ASGI haute performance
- **musicxmatch_api** - Librairie pour l'API Musixmatch (sans clé API)
- **difflib** - Suggestions de recherche avec correction de fautes de frappe

### Frontend
- **React 18** + **TypeScript** - Framework UI
- **Vite** - Build tool moderne
- **CSS vanilla** - Styling sans framework

### APIs et IA
- **Musixmatch API** - Récupération des paroles (via musicxmatch_api)
- **Groq AI** - Traduction et explication via LLM (llama-3.3-70b-versatile)

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** >= 16.x
- **npm** >= 8.x
- **Python** >= 3.8
- **pip** - Gestionnaire de paquets Python
- **Git** (optionnel)

Vérifier les versions :
```bash
node --version
npm --version
python3 --version
pip3 --version
```

---

## 🚀 Installation

### 1. Cloner ou télécharger le projet

```bash
cd /home/benjamin/Bureau/HACKATHON
```

### 2. Installer les dépendances du backend

```bash
cd backend
npm install
```

Dépendances installées :
- `express` - Serveur web
- `cors` - Support CORS
- `axios` - Requêtes HTTP
- `dotenv` - Variables d'environnement
- `typescript` + `@types/*` - Support TypeScript

### 3. Installer les dépendances du frontend

```bash
cd ../frontend
npm install
```

Dépendances installées :
- `react` + `react-dom` - Framework UI
- `typescript` - Typage statique
- `vite` - Build tool
- Outils de développement

### 4. Installer les dépendances du microservice Python

```bash
cd ../python-lyrics-service
pip3 install -r requirements.txt
```

Dépendances installées :
- `fastapi` - Framework web moderne
- `uvicorn` - Serveur ASGI
- `musicxmatch_api` - API Musixmatch (pas de clé API requise)

---

## ⚙️ Configuration

### Variables d'environnement du backend

Créer le fichier `backend/.env` avec les valeurs suivantes :

```env
# Port du serveur backend
PORT=3001

# URL du microservice Python
PYTHON_SERVICE_URL=http://localhost:8000

# Clé API Groq (OBLIGATOIRE)
# Obtenir sur : https://console.groq.com/
GROQ_API_KEY=votre_clé_groq_ici
```

### Obtenir la clé API Groq

#### Groq AI (pour la traduction)

1. Aller sur https://console.groq.com/
2. Créer un compte gratuit
3. Aller dans "API Keys"
4. Créer une nouvelle clé API
5. La copier dans `GROQ_API_KEY` dans le fichier `.env`

**Note importante :** Le microservice Python utilise la librairie `musicxmatch_api` qui **ne nécessite PAS de clé API Musixmatch**. La librairie gère l'authentification automatiquement via signature.

### Configuration du frontend

Aucune configuration nécessaire ! Le frontend est configuré pour communiquer avec le backend sur `http://localhost:3001`.

Si vous devez changer l'URL du backend, modifiez la constante `API_BASE_URL` dans [frontend/src/services/api.ts](frontend/src/services/api.ts).

---

## 🎬 Démarrage

### Option 1 : Script automatique (recommandé) 🚀

À la racine du projet :

```bash
./start-all.sh
```

Ce script démarre automatiquement **les 3 services** :
1. **Microservice Python** (port 8000) - Récupération des paroles
2. **Backend Node.js** (port 3001) - API principale et traduction
3. **Frontend React** (port 5173) - Interface utilisateur

**Arrêt :** Utilisez les commandes fournies à la fin du script :
```bash
pkill -f 'uvicorn main:app'
pkill -f 'ts-node src/index.ts'
pkill -f 'vite'
```

**Logs :**
```bash
# Voir les logs en temps réel
tail -f /tmp/python-service.log
tail -f /tmp/backend.log
tail -f /tmp/frontend.log
```

---

### Option 2 : Démarrage manuel (tous les services)

#### Terminal 1 - Microservice Python

```bash
cd python-lyrics-service
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Le microservice Python démarre sur **http://localhost:8000**

Vous devriez voir :
```
✅ Librairie musicxmatch_api importée avec succès
✅ Client MusixMatchAPI initialisé
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

**Documentation interactive :** http://localhost:8000/docs

#### Terminal 2 - Backend Node.js

```bash
cd backend
npm run dev
```

Le backend démarre sur **http://localhost:3001**

Vous devriez voir :
```
🚀 Serveur démarré sur http://localhost:3001
📋 Route santé: http://localhost:3001/health
🔗 Microservice Python: http://localhost:8000
```

#### Terminal 3 - Frontend React

```bash
cd frontend
npm run dev
```

Le frontend démarre sur **http://localhost:5173**

Vous devriez voir :
```
VITE v5.x.x  ready in 300 ms
➜  Local:   http://localhost:5173/
```

---

### Vérifier que tout fonctionne

#### Microservice Python

Tester la recherche :
```bash
curl "http://localhost:8000/search?artist=king+von&limit=5"
```

Réponse attendue : Liste de 5 chansons avec track_id, track_name, artist_name, track_rating

#### Backend Node.js

Tester la route de santé :
```bash
curl http://localhost:3001/health
```

Réponse attendue :
```json
{
  "status": "OK",
  "message": "Le serveur est opérationnel",
  "timestamp": "2026-01-17T..."
}
```

#### Frontend

Ouvrir dans un navigateur : **http://localhost:5173**

Vous devriez voir le formulaire de recherche avec 2 champs (Artiste et Titre).

---

## 💡 Utilisation

### 1. Rechercher des chansons

1. Ouvrir http://localhost:5173 dans votre navigateur
2. Entrer le nom de l'artiste (ex: **King Von**)
3. *Optionnel :* Entrer le titre de la chanson (ex: **Crazy Story**)
4. Cliquer sur **🔍 Rechercher**

**Note :** Vous pouvez rechercher uniquement par artiste pour voir toutes ses chansons populaires.

### 2. Sélectionner une chanson

Une liste de chansons s'affiche, triées par popularité (⭐ rating) :
- Titre de la chanson
- Nom de l'artiste
- Album
- Note de popularité

**Cliquez sur une chanson** pour charger ses paroles.

**Correction de fautes :** Si aucune chanson n'est trouvée, l'application propose des suggestions :
- Recherche : "kong von" → Suggestions : "King Von", "Young Thug", etc.
- Recherche : "travis scot" → Suggestion : "Travis Scott"

**Cliquez sur une suggestion** pour relancer la recherche automatiquement.

### 3. Visualiser les paroles

Les paroles s'affichent ligne par ligne avec :
- Un numéro pour chaque ligne
- Le texte de la ligne
- Un hint : "💡 Cliquez sur une ligne pour voir sa traduction"

**Chansons sans paroles :** Si les paroles ne sont pas disponibles, la chanson apparaît grisée et un message d'erreur s'affiche.

### 4. Traduire une ligne

1. **Cliquer** sur n'importe quelle ligne de paroles
2. Un **loader ⏳** apparaît pendant la traduction
3. Un **panneau** s'ouvre depuis le bas avec :
   - Le texte original
   - La traduction en français
   - Une explication du sens
4. Cliquer sur **✕** pour fermer le panneau
5. Cliquer sur une autre ligne pour traduire

### Exemple complet

```
Recherche : "king von" (artiste seulement)
   ↓
Liste de 10 chansons triées par popularité :
   1. Took Her To The O (⭐ 76)
   2. Crazy Story (⭐ 68)
   3. Armed & Dangerous (⭐ 67)
   ...
   ↓
Clic sur "Crazy Story"
   ↓
Affichage des paroles (43 lignes)
   ↓
Clic sur ligne 1 : "Got a drop on this flexing nigga"
   ↓
Panneau de traduction :
📝 "J'ai une info sur ce gars qui se la raconte"
💡 Expression d'argot signifiant avoir obtenu des informations...
```

---

## 🏗 Architecture

### Structure du projet

```
HACKATHON/
├── python-lyrics-service/      # Microservice Python (paroles)
│   ├── main.py                 # API FastAPI
│   ├── requirements.txt        # Dépendances Python
│   └── [Documentation]
│
├── backend/                    # API Node.js (proxy + traduction)
│   ├── src/
│   │   └── index.ts           # Point d'entrée, routes Express
│   ├── .env                   # Variables d'environnement (À CRÉER)
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # Application React
│   ├── src/
│   │   ├── App.tsx            # Composant principal
│   │   ├── App.css
│   │   ├── components/
│   │   │   ├── SearchForm.tsx         # Formulaire de recherche
│   │   │   ├── SearchForm.css
│   │   │   ├── SongSelector.tsx       # Sélection multi-résultats
│   │   │   ├── SongSelector.css
│   │   │   ├── SearchSuggestions.tsx  # Suggestions de correction
│   │   │   ├── TranslationPanel.tsx   # Panneau de traduction
│   │   │   └── TranslationPanel.css
│   │   ├── services/
│   │   │   └── api.ts         # Service API backend
│   │   ├── types/
│   │   │   └── index.ts       # Types TypeScript
│   │   ├── main.tsx           # Point d'entrée React
│   │   └── index.css
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── start-all.sh               # Script de démarrage automatique
├── README.md                  # Ce fichier
└── [Autres fichiers de documentation]
```

### Flux de données

```
┌──────────────┐
│  Utilisateur │
└──────┬───────┘
       │ 1. Recherche "artiste" (+ optionnel "titre")
       ▼
┌──────────────────────────────┐
│  Frontend (React)             │
│  http://localhost:5173        │
│  - SearchForm                 │
│  - App (state management)     │
└──────┬───────────────────────┘
       │ 2. GET /search?artist=...&track=...&limit=10
       ▼
┌──────────────────────────────┐
│  Backend Node.js (Proxy)      │
│  http://localhost:3001        │
│  - Route /search (proxy)      │
└──────┬───────────────────────┘
       │ 3. Appel microservice Python
       ▼
┌──────────────────────────────┐
│  Python Microservice          │
│  http://localhost:8000        │
│  - FastAPI + musicxmatch_api  │
└──────┬───────────────────────┘
       │ 4. Recherche API Musixmatch
       ▼
┌──────────────────────────────┐
│  Musixmatch API               │
│  (via musicxmatch_api)        │
└──────┬───────────────────────┘
       │ 5. Résultats bruts
       ▼
┌──────────────────────────────┐
│  Python Microservice          │
│  - Tri par track_rating       │
│  - Suggestions si 0 résultats │
└──────┬───────────────────────┘
       │ 6. Retour JSON structuré
       ▼
┌──────────────────────────────┐
│  Frontend                     │
│  - SongSelector               │
│  - Liste de chansons          │
└──────┬───────────────────────┘
       │ 7. Utilisateur clique sur une chanson
       │ GET /lyrics/{track_id}
       ▼
┌──────────────────────────────┐
│  Backend → Python → Musixmatch│
│  Récupération des paroles     │
└──────┬───────────────────────┘
       │ 8. Affichage des paroles
       ▼
┌──────────────────────────────┐
│  Frontend                     │
│  - Liste de paroles           │
│  - Lignes cliquables          │
└──────┬───────────────────────┘
       │ 9. Clic sur une ligne
       │ POST /translate { phrase: "..." }
       ▼
┌──────────────────────────────┐
│  Backend Node.js              │
│  - Route /translate           │
└──────┬───────────────────────┘
       │ 10. Appel LLM
       ▼
┌──────────────────────────────┐
│  Groq AI                      │
│  (llama-3.3-70b-versatile)    │
└──────┬───────────────────────┘
       │ 11. Traduction + explication
       ▼
┌──────────────────────────────┐
│  Frontend                     │
│  - TranslationPanel           │
│  - Affichage résultat         │
└───────────────────────────────┘
```

---

## 🔌 API Endpoints

### Backend Node.js Routes (port 3001)

| Méthode | Route | Description | Paramètres |
|---------|-------|-------------|------------|
| GET | `/health` | Vérifier l'état du serveur | - |
| GET | `/search` | Rechercher des chansons (proxy vers Python) | `artist`, `track` (optionnel), `limit` (query params) |
| GET | `/lyrics/:trackId` | Récupérer les paroles par ID (proxy vers Python) | `trackId` (URL param) |
| POST | `/translate` | Traduire et expliquer une phrase | `phrase` (JSON body) |

### Microservice Python Routes (port 8000)

| Méthode | Route | Description | Paramètres |
|---------|-------|-------------|------------|
| GET | `/health` | Vérifier l'état du service | - |
| GET | `/search` | Rechercher des chansons sur Musixmatch | `artist`, `track` (optionnel), `limit` (query params) |
| GET | `/lyrics/{track_id}` | Récupérer les paroles d'une chanson | `track_id` (URL param) |
| GET | `/docs` | Documentation interactive Swagger | - |

### Exemples de requêtes

#### GET /health (Backend)

```bash
curl http://localhost:3001/health
```

**Réponse :**
```json
{
  "status": "OK",
  "message": "Le serveur est opérationnel",
  "timestamp": "2026-01-17T10:30:00.000Z"
}
```

#### GET /search (Python via Backend)

```bash
curl "http://localhost:8000/search?artist=king+von&limit=5"
```

**Réponse :**
```json
{
  "success": true,
  "count": 5,
  "songs": [
    {
      "track_id": 193718566,
      "track_name": "Took Her To The O",
      "artist_name": "King Von",
      "album_name": "Levon James",
      "has_lyrics": true,
      "track_rating": 76
    },
    {
      "track_id": 184018295,
      "track_name": "Crazy Story",
      "artist_name": "King Von",
      "album_name": "Grandson, Vol. 1",
      "has_lyrics": true,
      "track_rating": 68
    }
  ]
}
```

**Avec suggestions (0 résultats) :**
```bash
curl "http://localhost:8000/search?artist=kong+von&limit=5"
```

**Réponse :**
```json
{
  "success": false,
  "count": 0,
  "songs": [],
  "message": "Aucune chanson trouvée",
  "suggestions": ["king von", "Young Thug", "NBA YoungBoy", "Metro Boomin"]
}
```

#### GET /lyrics/{track_id} (Python)

```bash
curl "http://localhost:8000/lyrics/184018295"
```

**Réponse :**
```json
{
  "success": true,
  "artist": "King Von",
  "track": "Crazy Story",
  "lyricCount": 43,
  "lyrics": [
    { "id": 1, "text": "Got a drop on this flexing nigga, he from Tennessee" },
    { "id": 2, "text": "I had a thot she be with the shits, she told me where he be" }
  ]
}
```

#### POST /translate (Backend)

```bash
curl -X POST http://localhost:3001/translate \
  -H "Content-Type: application/json" \
  -d '{"phrase": "Got a drop on this flexing nigga"}'
```

**Réponse :**
```json
{
  "translation": "J'ai une info sur ce gars qui se la raconte",
  "explanation": "Expression d'argot signifiant avoir obtenu des informations sur quelqu'un qui affiche sa richesse ou son statut de manière ostentatoire."
}
```

---

## 📚 Documentation

### Documentation principale
- **README.md** (ce fichier) - Guide complet
- **QUICKSTART.md** - Démarrage rapide
- **STATUS.md** - État du projet
- **COMPLETE.md** - Application complète
- **FLUX.md** - Diagrammes détaillés

### Documentation backend
- **backend/API.md** - Documentation API complète
- **backend/LYRICS_ROUTE.md** - Route GET /lyrics
- **backend/TRANSLATE_ROUTE.md** - Route POST /translate
- **backend/IMPLEMENTATION.md** - Détails implémentation

### Documentation frontend
- **frontend/GUIDE.md** - Guide frontend
- **frontend/ETAPE4.md** - Documentation étape 4
- **frontend/ETAPE5.md** - Documentation étape 5

---

## 🧪 Tests

### Tests manuels backend

```bash
cd backend

# Tester la route /lyrics
npm run test:routes

# Tester la route /translate
npm run test:translate
```

### Build de production

**Backend :**
```bash
cd backend
npm run build
npm start
```

**Frontend :**
```bash
cd frontend
npm run build
# Les fichiers sont dans dist/
```

---

## 🐛 Dépannage

### Problème 1 : Le backend Node.js ne démarre pas

**Erreur :** "GROQ_API_KEY n'est pas défini"

**Solution :**
1. Vérifier que le fichier `backend/.env` existe
2. Vérifier que `GROQ_API_KEY` est définie avec une valeur valide
3. Redémarrer le backend

```bash
cd backend
cat .env  # Vérifier le contenu
npm run dev
```

---

### Problème 2 : Le microservice Python ne démarre pas

**Erreur :** "No module named 'fastapi'" ou "No module named 'musicxmatch_api'"

**Solution :**
```bash
cd python-lyrics-service
pip3 install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

### Problème 3 : Erreur CORS

**Erreur :** "CORS policy: No 'Access-Control-Allow-Origin'"

**Solution :**
1. Vérifier que le backend est démarré
2. Vérifier que `cors` est installé dans le backend
3. Tester le backend directement :
```bash
curl http://localhost:3001/health
```

---

### Problème 4 : Aucune chanson trouvée

**Erreur :** "Aucune chanson trouvée" lors de la recherche

**Solutions :**
- Vérifier l'orthographe de l'artiste
- Utiliser les suggestions proposées par l'application
- Essayer avec un artiste populaire (ex: "Drake", "The Weeknd")
- Vérifier que le microservice Python est démarré (port 8000)
- Consulter les logs : `tail -f /tmp/python-service.log`

---

### Problème 5 : Paroles non disponibles

**Erreur :** "😔 Désolé, les paroles de cette chanson ne sont pas disponibles"

**Explication :** Certaines chansons indiquent `has_lyrics: true` mais Musixmatch ne fournit pas les paroles réelles. C'est une limitation de l'API.

**Solution :** Essayer une autre chanson de l'artiste.

---

### Problème 6 : La traduction ne fonctionne pas

**Erreur :** Erreur lors du clic sur une ligne

**Solutions :**
1. Vérifier que `GROQ_API_KEY` est définie dans `backend/.env`
2. Vérifier que le backend est démarré
3. Tester directement avec curl :
```bash
curl -X POST http://localhost:3001/translate \
  -H "Content-Type: application/json" \
  -d '{"phrase": "Hello world"}'
```

---

### Problème 7: Port déjà utilisé

**Erreur :** "Port 3001 is already in use" ou "Port 8000 is already in use"

**Solution :**
```bash
# Arrêter tous les services
pkill -f 'uvicorn main:app'
pkill -f 'ts-node src/index.ts'
pkill -f 'vite'

# Redémarrer
./start-all.sh
```

**Ou trouver et tuer le processus spécifique :**
```bash
# Trouver le processus
lsof -i :3001    # ou :8000

# Tuer le processus
kill -9 <PID>
```

---

## 📊 Performance

- **Recherche de chansons** : ~0.5-1 seconde (Musixmatch via musicxmatch_api)
- **Chargement des paroles** : ~0.5-1 seconde
- **Traduction** : ~1-3 secondes (LLM via Groq AI)
- **Suggestions** : ~1-2 secondes (validation avec API)
- **Build frontend** : ~1-2 secondes
- **Taille du bundle** : ~200 KB (minifié)

---

## 🔒 Sécurité

- ✅ **La clé API Groq est côté backend uniquement**
- ✅ **Pas de clé API Musixmatch nécessaire** (musicxmatch_api gère l'authentification)
- ✅ **Le frontend ne communique qu'avec le backend Node.js**
- ✅ **CORS configuré pour sécuriser les requêtes**
- ✅ **Variables d'environnement dans .env (exclu du Git)**
- ✅ **Validation des paramètres côté backend et Python**
- ✅ **Architecture microservices** : isolation des responsabilités

---

## 🎯 Fonctionnalités futures (optionnel)

- Sélection de plusieurs langues de traduction
- Cache des traductions en mémoire (Redis)
- Historique des recherches persistant
- Mode sombre / Mode clair
- Export des traductions en PDF
- Favoris et playlists personnalisées
- Authentification utilisateur
- Paroles synchronisées (karaoké)
- Comparaison de traductions (humaine vs IA)

---

## 👥 Auteurs

Développé pour le Hackathon - Janvier 2026

---

## 📄 Licence

Ce projet est un prototype de hackathon à usage éducatif.

---

## 🆘 Support

En cas de problème :

1. Consulter la section [Dépannage](#-dépannage)
2. Vérifier les logs du backend et du frontend
3. Consulter la documentation détaillée dans les fichiers `.md`

---

## ⚡ Démarrage rapide (TL;DR)

```bash
# 1. Installer les dépendances
cd backend && npm install
cd ../frontend && npm install
cd ../python-lyrics-service && pip3 install -r requirements.txt

# 2. Configurer les variables d'environnement
# Créer backend/.env avec :
# GROQ_API_KEY=votre_clé_groq_ici
# PYTHON_SERVICE_URL=http://localhost:8000

# 3. Démarrer l'application (tous les services)
cd ..
./start-all.sh

# 4. Ouvrir le navigateur
# http://localhost:5173
```

**URLs :**
- Frontend : http://localhost:5173
- Backend Node.js : http://localhost:3001
- Python Microservice : http://localhost:8000
- API Health Backend : http://localhost:3001/health
- API Health Python : http://localhost:8000/health
- Documentation Python : http://localhost:8000/docs

---

**🎉 Bon usage de Lyrics Translator ! 🎉**
