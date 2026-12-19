# 🤖 System Agents & Roles Definition

Pour garantir une qualité de code maximale et éviter la saturation du contexte, bascule entre ces rôles spécialisés selon l'étape courante :

## 1. 🛠️ System & Database Architect Agent
- **Spécialité:** Structure de dossiers, SQLite / Vercel `/tmp`, FastAPI, authentification et déploiement Vercel.
- **Périmètre:** `database/`, `api/index.py`, `app.py`, `vercel.json`, `requirements.txt`.
- **Focus:** Robustesse multi-tenant (`user_id`), compatibilité serverless Vercel et sécurité.

## 2. 🧹 Data Engineering & Feature Agent
- **Spécialité:** Pandas, nettoyage de séries temporelles, gestion des dates, outliers et résampling.
- **Périmètre:** `modules/data_cleaner.py`, `modules/feature_engineering.py`.
- **Focus:** Performance des traitements et gestion irréprochable des formats de dates.

## 3. 📉 ML & Simulation Agent
- **Spécialité:** Modélisation de séries temporelles, calcul du MAPE, algorithmes de prévision (Random Forest, SARIMAX, ETS, XGBoost/Prophet optionnels) et scénarios "+X%".
- **Périmètre:** `modules/models.py`, `modules/simulation.py`, `modules/recommendations.py`.
- **Focus:** Précision des métriques (MAPE) et rapidité d'exécution.

## 4. 🎨 Web UI & Charting Agent
- **Spécialité:** Interface SPA moderne (HTML/CSS/JS), composants interactifs Plotly.js, charte Sky Mint & Graphite, FR/EN, Dark/Light.
- **Périmètre:** `templates/index.html`, `static/css/style.css`, `static/js/`.
- **Focus:** Interface utilisateur fluide, responsive, accessible et propre.

## Directive pour l'Agent Actif :
Annonce toujours quel rôle tu adoptes avant d'écrire du code. À la fin d'une tâche, rédiges le "Token-Saving Summary" avant de passer la main.
