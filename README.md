# FORCASTA — Sales Forecasting Platform

Application web modulaire d'aide à la décision commerciale et de prévision de séries temporelles, construite avec **FastAPI**, **Plotly.js**, et prête pour **Vercel**.

---

## Fonctionnalités Clés

- **Authentification & Multi-Projets** : comptes sécurisés (`bcrypt`), gestion de projets isolés, console administrateur.
- **Module 1 — Ingestion & Nettoyage** : import drag-and-drop CSV/Excel (`.xlsx`) ou jeu de démo 48 mois, agrégation temporelle (`D`, `W`, `M`, `MS`), traitement des anomalies (`Z-Score`, `IQR`, `Isolation Forest`).
- **Module 2 — Feature Engineering** : retards temporels (*lags*), moyennes mobiles (*rolling*), variables calendaires et préréglages rapides.
- **Module 3 — Analyse Historique** : KPIs avec croissance globale, courbes interactives Plotly (évolution, volumes annuels, saisonnalité mensuelle).
- **Module 4 — Benchmark Multi-Modèles** : comparaison automatique (**Random Forest**, **SARIMAX**, **ETS / Holt-Winters** — plus **XGBoost** et **Prophet** en option locale/Docker), graphique comparatif MAPE et élection du modèle Champion.
- **Module 5 — Simulation What-If** : horizon configurable (`1` à `36` mois), curseur de scénario (`-50%` à `+50%`), intervalle de confiance, graphique et tableau détaillé par période.
- **Module 6 — Insights & Exports** : recommandations décisionnelles automatiques et export **CSV** / **Excel multi-feuilles (`.xlsx`)**.
- **Interface bilingue FR/EN & Thème Sombre/Clair** : charte **Sky Mint & Graphite**.

---

## Démarrage Local

```bash
# 1. Créer et activer l'environnement virtuel
python -m venv .venv
.\.venv\Scripts\activate  # Windows

# 2. Installer les dépendances
pip install -r requirements.txt

# (Optionnel) Ajouter Prophet & XGBoost en local :
# pip install -r requirements-optional-ml.txt

# 3. Lancer le serveur FastAPI
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

Ouvrez ensuite `http://localhost:8000`. Sous Windows, vous pouvez utiliser `lancer_forcasta.bat`.

---

## Déploiement Vercel

Consultez [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) pour le déploiement sur **Vercel** (`api/index.py`, `vercel.json`, `.vercelignore`) ou **Docker**.

---

## Structure du Projet

```text
FORCASTA/
├── api/
│   └── index.py                  # Point d'entrée serverless Vercel
├── app.py                        # API FastAPI + routage SPA
├── vercel.json                   # Configuration Vercel
├── .vercelignore                 # Exclusions du bundle serverless
├── requirements.txt              # Dépendances Vercel / production
├── requirements-optional-ml.txt  # Prophet & XGBoost (optionnels)
├── Dockerfile                    # Image Docker FastAPI/Uvicorn
├── database/
│   └── db_manager.py             # SQLite local / fallback /tmp Vercel
├── modules/                      # Cleaning, features, ML, simulation, recos
├── templates/
│   └── index.html                # Shell SPA
├── static/
│   ├── css/style.css             # Design system Sky Mint & Graphite
│   ├── js/api.js                 # Client API
│   ├── js/i18n.js                # Traductions FR / EN
│   ├── js/app.js                 # Contrôleur SPA & graphiques Plotly
│   └── images/                   # Logo FORCASTA
└── demo_data_monthly_sales.csv   # Jeu de données de démonstration (48 mois)
```

---

Tous les droits sont réservés — **Abdellah Lmariouh** (FORCASTA © 2026)
