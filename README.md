# TimeTravel Agency — Webapp Interactive

Webapp vitrine pour une agence de voyage temporel de luxe fictive, créée avec l'assistance d'IA générative dans le cadre d'un projet pédagogique.

🔗 **Démo** : [ynov.mathieumarquet.fr](https://ynov.mathieumarquet.fr)

## 🛠️ Stack technique
- HTML5 / CSS3 / JavaScript vanilla
- PHP 8 (proxy sécurisé vers l'API IA)
- OpenRouter API (multi-modèle)
- Hébergement : o2switch

## ✨ Features
- Landing page immersive avec vidéo hero
- Galerie interactive de 3 destinations temporelles (Paris 1889, Florence 1504, Crétacé −65M)
- Modal détaillée par voyage : programme, inclusions, contexte d'époque
- Chatbot IA conversationnel (français, scope restreint aux voyages)
- Formulaire de réservation multi-étapes avec persistance localStorage
- Rate limiting serveur, HTTPS/HSTS, protection `.env`

## 🤖 IA utilisées
- **Maquette** : Claude Design (Anthropic) — génération initiale de l'`index.html`
- **Développement** : Claude Code dans Visual Studio Code — refactor, intégration, sécurité
- **Chatbot** : OpenRouter API — modèles Mistral / Google Gemma / NVIDIA Nemotron
- **Visuels (phase 1)** : Gemini — images et vidéos d'ambiance des destinations

## 🔐 Sécurité
Le fichier `.env` contenant la clé API **n'est pas** publié sur GitHub (listé dans `.gitignore`). Un `.env.example` sert de modèle. La clé vit uniquement côté serveur, jamais exposée au navigateur — toutes les requêtes IA transitent par un proxy PHP.

## 👥 Équipe
Mathieu MARQUET · Thomas BRILLANT · Samuel LATRILLE · Joséphine SITARZ

## 📄 Licence
Projet pédagogique — M1/M2 Digital & IA · Ynov Campus
