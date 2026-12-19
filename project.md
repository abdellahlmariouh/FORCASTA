# 📊 Sales Forecasting App — PRD & Tech Spec

## 1. Vision & Architecture Globale
Application web de prévision de ventes basée sur des séries temporelles globales (Date, Ventes).
- **Framework UI:** Streamlit (Architecture multi-pages via `pages/`)
- **Backend / Data Science:** Pandas, NumPy, Scikit-Learn, Statsmodels, Prophet / LightGBM
- **Base de données / Auth:** SQLite (`sqlite3`) pour l'isolation multi-utilisateurs et la gestion des projets
- **Visualisation:** Plotly Express & Plotly Graph Objects
- **Exports:** CSV et Excel (OpenPyXL)

## 2. Règle d'Or — Optimisation des Tokens & Contexte
1. **Implémentation Modulaire:** Traiter et valider UN SEUL module à la fois.
2. **Résumé d'État:** À la fin de chaque module, générer un résumé synthétique des contrats d'API (fonctions, variables `st.session_state` créées) pour permettre de nettoyer le contexte sans perdre le fil.
3. **Séparation Stricte:** Toute la logique métier réside dans `modules/` et `database/`. Les pages UI dans `pages/` doivent rester ultra-légères.

## 3. Workflow des Modules
- **Module 1 (Auth):** Login, gestion multi-utilisateurs et isolation des projets par User ID.
- **Module 2 (Cleaning):** Upload CSV/Excel, parsing automatique des dates, traitement des valeurs manquantes et outliers.
- **Module 3 (Features):** Gestion de la granularité (Jour, Semaine, Mois, Trimestre) et agrégation.
- **Module 4 (Historical Insights):** Analyse visuelle du passé (saisonnalité, tendance, impact des promos passées).
- **Module 5 (Model Config & Choice):** Détection automatique du modèle Champion basé sur le **MAPE**, sélection manuelle possible (Prophet, ARIMA, Random Forest/XGBoost).
- **Module 6 (Future Simulation):** Saisie des événements futurs et simulation d'impact (ex: +10% de ventes pendant une promo).
- **Module 7 (Forecast Analysis):** Visualisation des prévisions (3, 6 ou 12 mois) avec superposition historique/baseline/simulé.
- **Module 8 (Recommendations):** Recommandations métier automatiques basées sur le MAPE et la tendance.
- **Module 9 (Export):** Export des résultats et données nettoyées en Excel et CSV.