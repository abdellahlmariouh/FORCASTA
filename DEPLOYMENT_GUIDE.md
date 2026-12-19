# 🚀 Guide de Déploiement FORCASTA (Vercel & Docker)

FORCASTA fonctionne désormais exclusivement sur **FastAPI + Web UI moderne** (Streamlit a été supprimé) et est configuré pour un déploiement direct sur **Vercel**.

---

## ▲ Méthode 1 : Vercel (Recommandé)

Les fichiers suivants sont déjà prêts à la racine du projet :
- `api/index.py` : point d'entrée serverless Vercel qui expose `app` (FastAPI).
- `vercel.json` : routage HTTP/static et timeout (`maxDuration: 60`).
- `.vercelignore` : exclusion des fichiers lourds (`.venv`, `data_storage`, `logo_forcasta.jpg`, etc.).
- `requirements.txt` : dépendances allégées compatibles Vercel (`Random Forest`, `SARIMAX`, `ETS`).

### Étapes :
1. **Pousser le projet sur GitHub** (après vos tests locaux).
2. Aller sur [vercel.com](https://vercel.com) → **Add New Project**.
3. Importer votre dépôt GitHub `FORCASTA`.
4. Conserver les paramètres détectés automatiquement (aucune commande build frontend requise).
5. Cliquer sur **Deploy**.

### ⚠️ Points importants sur Vercel Serverless :
- **Stockage temporaire (`/tmp`)** : en mode Vercel, SQLite (`sales_forecasting.db`) et les fichiers de projets (`data_storage/`) sont automatiquement redirigés vers `/tmp/forcasta/`. Ce stockage est **éphémère** et peut être réinitialisé lors d'un redémarrage à froid ou redéploiement. Pour une persistance définitive en production, connectez une base externe (ex. PostgreSQL / Supabase) et un stockage objet (ex. Vercel Blob / S3).
- **Taille max. des uploads** : Vercel limite le corps des requêtes HTTP à **4,5 Mo** (l'application applique un plafond de sécurité à 4,2 Mo sur Vercel).
- **Moteurs ML** : `prophet` et `xgboost` sont isolés dans `requirements-optional-ml.txt` pour éviter des bundles trop lourds / échecs de compilation CmdStan sur Vercel. Les moteurs **Random Forest**, **SARIMAX** et **ETS (Holt-Winters)** sont actifs nativement.

---

## 🐳 Méthode 2 : Docker / Render / Railway (Persistance disque)

Si vous souhaitez conserver SQLite et `data_storage/` sur disque persistant et/ou activer `Prophet` et `XGBoost` :

```bash
# Construire l'image Docker
docker build -t forcasta .

# Lancer le conteneur avec volumes persistants
docker run -d -p 8000:8000 \
  -v $(pwd)/database:/app/database \
  -v $(pwd)/data_storage:/app/data_storage \
  --name forcasta-app forcasta
```

L'application sera accessible sur `http://localhost:8000` (healthcheck : `/api/health`).
