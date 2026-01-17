#!/bin/bash

# Script pour lancer tous les services de l'application Lyrics Translator

echo "🚀 Démarrage de l'application Lyrics Translator..."
echo ""

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Répertoire du projet
PROJECT_DIR="/home/benjamin/Bureau/HACKATHON"

# 1. Démarrer le microservice Python
echo -e "${BLUE}[1/3]${NC} Démarrage du microservice Python (port 8000)..."
cd "$PROJECT_DIR/python-lyrics-service"
source "$PROJECT_DIR/.venv/bin/activate"
uvicorn main:app --reload --host 0.0.0.0 --port 8000 > /tmp/python-service.log 2>&1 &
PYTHON_PID=$!
echo -e "${GREEN}✅ Python microservice démarré (PID: $PYTHON_PID)${NC}"
echo ""

# Attendre que Python soit prêt
sleep 2

# 2. Démarrer le backend Node.js
echo -e "${BLUE}[2/3]${NC} Démarrage du backend Node.js (port 3001)..."
cd "$PROJECT_DIR/backend"
npm run dev > /tmp/backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✅ Backend Node.js démarré (PID: $BACKEND_PID)${NC}"
echo ""

# Attendre que le backend soit prêt
sleep 3

# 3. Démarrer le frontend React
echo -e "${BLUE}[3/3]${NC} Démarrage du frontend React (port 5173)..."
cd "$PROJECT_DIR/frontend"
npm run dev > /tmp/frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✅ Frontend React démarré (PID: $FRONTEND_PID)${NC}"
echo ""

# Attendre que tout soit prêt
sleep 3

echo "════════════════════════════════════════════════════════"
echo ""
echo "🎉 Tous les services sont démarrés !"
echo ""
echo "📋 Services en cours d'exécution :"
echo "   • Python Microservice : http://localhost:8000"
echo "   • Backend Node.js     : http://localhost:3001"
echo "   • Frontend React      : http://localhost:5173"
echo ""
echo "🌐 Ouvrez votre navigateur sur : http://localhost:5173"
echo ""
echo "📊 Logs disponibles :"
echo "   • Python    : tail -f /tmp/python-service.log"
echo "   • Backend   : tail -f /tmp/backend.log"
echo "   • Frontend  : tail -f /tmp/frontend.log"
echo ""
echo "🛑 Pour arrêter tous les services :"
echo "   pkill -f 'uvicorn main:app'"
echo "   pkill -f 'ts-node src/index.ts'"
echo "   pkill -f 'vite'"
echo ""
echo "════════════════════════════════════════════════════════"
