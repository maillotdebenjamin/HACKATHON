# 🚀 Quick Start Guide

## Configuration initiale (une seule fois)

### 1. Backend Node.js
```bash
cd backend
npm install
```

Créer le fichier `.env` :
```env
PORT=3001
PYTHON_SERVICE_URL=http://localhost:8000
GROQ_API_KEY=votre_clé_groq_ici
```

### 2. Frontend
```bash
cd frontend
npm install
```

### 3. Microservice Python
```bash
cd python-lyrics-service
pip3 install -r requirements.txt
```

**Note :** Pas de clé API Musixmatch nécessaire !

---

## Démarrage de l'application

### Option A : Script automatique (recommandé) ⭐
```bash
./start-all.sh
```

Ce script démarre automatiquement les 3 services :
- Python Microservice (port 8000)
- Backend Node.js (port 3001)
- Frontend React (port 5173)

### Option B : Manuel (3 terminaux)

**Terminal 1 - Python Microservice :**
```bash
cd python-lyrics-service
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Backend Node.js :**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend React :**
```bash
cd frontend
npm run dev
```

---

## URLs

- **Frontend** : http://localhost:5173
- **Backend** : http://localhost:3001
- **Python** : http://localhost:8000
- **Health Check Backend** : http://localhost:3001/health
- **Health Check Python** : http://localhost:8000/health
- **Documentation Python** : http://localhost:8000/docs

---

## Utilisation

1. Ouvrir http://localhost:5173
2. Entrer un artiste (ex: "King Von")
3. *Optionnel :* Entrer un titre (ex: "Crazy Story")
4. Cliquer sur "🔍 Rechercher"
5. Une liste de chansons s'affiche (triées par popularité)
6. Cliquer sur une chanson
7. Les paroles s'affichent ligne par ligne
8. Cliquer sur une ligne pour voir la traduction

---

## Tests rapides

### Backend
```bash
# Test santé
curl http://localhost:3001/health

# Test traduction
curl -X POST http://localhost:3001/translate \
  -H "Content-Type: application/json" \
  -d '{"phrase": "Hello world"}'
```

### Python
```bash
# Test recherche
curl "http://localhost:8000/search?artist=drake&limit=5"

# Test paroles
curl "http://localhost:8000/lyrics/184018295"
```

### Frontend
```bash
cd frontend
npm run build           # Vérifier compilation
```

---

## Obtenir la clé API

### Groq AI (REQUIS)
1. Aller sur https://console.groq.com/
2. Créer un compte gratuit
3. Aller dans "API Keys"
4. Créer une nouvelle clé
5. Copier dans `backend/.env` → `GROQ_API_KEY=...`

**Note :** Musixmatch ne nécessite PAS de clé API (géré automatiquement)

---

## Structure du projet

```
HACKATHON/
├── backend/          # API Node.js + Express
├── frontend/         # React + TypeScript
├── README.md         # Documentation complète
├── QUICKSTART.md     # Ce fichier
├── STATUS.md         # État d'avancement
├── FLUX.md           # Diagrammes de flux
└── start-app.sh      # Script de démarrage
```

---

## Dépannage

### Backend ne démarre pas
- Vérifier que le fichier `.env` existe dans `backend/`
- Vérifier que les clés API sont valides
- Vérifier que le port 3001 est libre

### Frontend ne se connecte pas
- Vérifier que le backend est démarré
- Vérifier http://localhost:3001/health
- Vérifier la console du navigateur pour les erreurs CORS

### Chanson non trouvée
- Vérifier l'orthographe
- Essayer avec une chanson populaire
- Vérifier que la clé Musixmatch est valide

---

## Commandes utiles

```bash
# Vérifier que le backend répond
curl http://localhost:3001/health

# Tester la route lyrics
curl "http://localhost:3001/lyrics?artist=John%20Lennon&track=Imagine"

# Tester la route translate
curl -X POST http://localhost:3001/translate \
  -H "Content-Type: application/json" \
  -d '{"phrase": "Hello world"}'

# Build pour production
cd backend && npm run build
cd frontend && npm run build
```

---

## Prochaines étapes

Voir [STATUS.md](STATUS.md) pour l'état d'avancement et les prochaines fonctionnalités à implémenter.

---

**Besoin d'aide ?**
- Consulter [README.md](README.md) pour la documentation complète
- Consulter [backend/API.md](backend/API.md) pour l'API
- Consulter [FLUX.md](FLUX.md) pour comprendre le flux de données
