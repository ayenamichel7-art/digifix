# 💎 DigiFix - Expertise Digitale de Haute Précision

![DigiFix Banner](https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg)

**DigiFix** est une plateforme moderne de gestion de services digitaux, conçue avec une architecture robuste **Laravel (Backend)** et **React/Vite (Frontend)**, entièrement conteneurisée avec **Docker**.

## 🚀 Fonctionnalités Clés

- 🏗️ **Architecture Full-stack** : Laravel 11 + React (Vite).
- 🔐 **Sécurité Avancée** : Isolation réseau Docker, Headers de sécurité Nginx, et protection contre les failles critiques (Axios/Vite patches).
- 🐳 **Docker-Ready** : Environnement complet prêt à l'emploi (PHP, Node, PostgreSQL, Minio, Redis/Soketi).
- 📊 **Tableaux de Bord Dynamiques** : Interfaces distinctes pour les Clients et les Administrateurs avec un design Glassmorphic premium.
- 🛠️ **Utilitaires Intégrés** : Système de sauvegarde automatisé, gestion des tunnels Cloudflare.

---

## 🛠️ Installation & Démarrage rapide

### Pré-requis
- Docker & Docker Compose
- Git

### Étape 1 : Cloner le projet
```bash
git clone https://github.com/votre-username/digifix.git
cd digifix
```

### Étape 2 : Configuration d'environnement
Copiez le fichier d'exemple et ajustez vos variables si nécessaire :
```bash
cp .env.example .env
```

### Étape 3 : Lancer l'infrastructure
```bash
docker compose up -d --build
```

### Étape 4 : Initialisation de la base de données
```bash
docker exec digifix-backend php artisan migrate --seed --force
```

---

## 🌐 Accès aux Services

| Service | URL locale |
| :--- | :--- |
| **🌍 Application (Gateway)** | [http://localhost:8080](http://localhost:8080) |
| **💻 Frontend (HMR)** | [http://localhost:5173](http://localhost:5173) |
| **🔌 Backend API** | [http://localhost:8000](http://localhost:8000) |
| **📦 Minio Console** | [http://localhost:9001](http://localhost:9001) |

---

## 🔒 Sécurité & Maintenance

### Sauvegardes
Un script de sauvegarde est disponible dans `scripts/backup-db.sh`. Il est pré-configuré pour s'exécuter via `cron` chaque nuit à 3h00.

### Audit de sécurité
Le projet a été audité contre les vulnérabilités courantes (OWASP).
- **Backend** : `composer audit`
- **Frontend** : `npm audit` inside docker.

---

## 📄 Licence
Ce projet est sous licence **MIT**.
