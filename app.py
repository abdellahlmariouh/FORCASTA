import os
import io
import re
import json
import sqlite3
import datetime
import numpy as np
import pandas as pd
from typing import Optional, List
from fastapi import FastAPI, HTTPException, UploadFile, File, Form, Depends, Query
from fastapi.responses import HTMLResponse, FileResponse, StreamingResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from database.db_manager import (
    init_db,
    verify_user,
    create_user,
    get_user_by_id,
    get_all_users,
    update_user_role,
    update_user_password,
    delete_user,
    create_project,
    get_user_projects,
    get_project_by_id,
    get_all_projects_admin,
    delete_project,
    get_db_stats,
    vacuum_database,
    reset_all_users_and_create_admin,
    DB_PATH,
    DATA_STORAGE_DIR,
    IS_VERCEL
)
from modules.data_cleaner import load_data, clean_data
from modules.feature_engineering import engineer_all_features
from modules.models import evaluate_all_models, infer_freq, PROPHET_AVAILABLE, XGB_AVAILABLE
from modules.simulation import refit_and_forecast
from modules.recommendations import generate_recommendations

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(BASE_DIR, "static")
TEMPLATES_DIR = os.path.join(BASE_DIR, "templates")
DEMO_CSV_PATH = os.path.join(BASE_DIR, "demo_data_monthly_sales.csv")
MAX_UPLOAD_BYTES = int(4.2 * 1024 * 1024) if IS_VERCEL else int(50 * 1024 * 1024)

# Initialize Database
init_db()

# Ensure writable storage directory exists (uses /tmp on Vercel)
os.makedirs(DATA_STORAGE_DIR, exist_ok=True)

app = FastAPI(title="FORCASTA - Sales Forecasting App", version="2.1.0")

# Mount static files
if os.path.isdir(STATIC_DIR):
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


def get_available_models() -> List[str]:
    models = ["Random Forest", "SARIMAX", "ETS"]
    if XGB_AVAILABLE:
        models.insert(1, "XGBoost")
    if PROPHET_AVAILABLE:
        models.append("Prophet")
    return models


def safe_filename(name: str, fallback: str = "forcasta") -> str:
    cleaned = re.sub(r"[^A-Za-z0-9._-]+", "_", str(name or "").strip()).strip("_")
    return cleaned or fallback


# ═════════════════════════════════════════════════════════════════════════════
# PYDANTIC SCHEMAS
# ═════════════════════════════════════════════════════════════════════════════
class LoginRequest(BaseModel):
    username: str
    password: str

class RegisterRequest(BaseModel):
    username: str
    password: str

class ProjectCreateRequest(BaseModel):
    user_id: int
    name: str
    description: Optional[str] = ""

class CleanRequest(BaseModel):
    date_col: str
    sales_col: str
    freq: str = "M"
    handle_outliers: bool = True
    outlier_method: Optional[str] = "zscore"

class FeatureRequest(BaseModel):
    lags: List[int] = [1, 2, 3]
    rolling_windows: List[int] = [3, 6]

class ModelSelectRequest(BaseModel):
    model_name: str

class ForecastRequest(BaseModel):
    horizon: int = 12
    scenario_pct: float = 0.0

class AdminUserCreate(BaseModel):
    username: str
    password: str
    role: str = "user"

class AdminRoleUpdate(BaseModel):
    role: str

class AdminPasswordUpdate(BaseModel):
    password: str


# ═════════════════════════════════════════════════════════════════════════════
# HELPER FUNCTIONS
# ═════════════════════════════════════════════════════════════════════════════
def get_project_file(project_id: int, suffix: str) -> str:
    return os.path.join(DATA_STORAGE_DIR, f"project_{project_id}_{suffix}.csv")

def get_project_meta_path(project_id: int) -> str:
    return os.path.join(DATA_STORAGE_DIR, f"project_{project_id}_meta.json")

def read_project_meta(project_id: int) -> dict:
    meta_path = get_project_meta_path(project_id)
    if os.path.exists(meta_path):
        try:
            with open(meta_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}

def save_project_meta(project_id: int, data: dict):
    meta_path = get_project_meta_path(project_id)
    existing = read_project_meta(project_id)
    existing.update(data)
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(existing, f, indent=2, ensure_ascii=False)


@app.get("/api/health")
def api_health():
    return {
        "status": "ok",
        "version": "2.1.0",
        "runtime": "vercel" if IS_VERCEL else "local",
        "persistent_storage": not IS_VERCEL,
        "available_models": get_available_models(),
        "max_upload_mb": round(MAX_UPLOAD_BYTES / (1024 * 1024), 1)
    }


# ═════════════════════════════════════════════════════════════════════════════
# 1. AUTHENTICATION ENDPOINTS
# ═════════════════════════════════════════════════════════════════════════════
@app.post("/api/auth/login")
def api_login(req: LoginRequest):
    user = verify_user(req.username.strip(), req.password)
    if not user:
        raise HTTPException(status_code=401, detail="Nom d'utilisateur ou mot de passe incorrect.")
    return {
        "id": user["id"],
        "username": user["username"],
        "role": user["role"]
    }

@app.post("/api/auth/register")
def api_register(req: RegisterRequest):
    username = req.username.strip()
    if not username or not req.password:
        raise HTTPException(status_code=400, detail="Veuillez renseigner tous les champs.")
    user_id = create_user(username, req.password, role="user")
    if not user_id:
        raise HTTPException(status_code=409, detail="Ce nom d'utilisateur est déjà utilisé.")
    return {
        "id": user_id,
        "username": username,
        "role": "user"
    }

@app.get("/api/auth/user/{user_id}")
def api_get_user(user_id: int):
    user = get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="Utilisateur introuvable.")
    return user


# ═════════════════════════════════════════════════════════════════════════════
# 2. PROJECTS MANAGEMENT
# ═════════════════════════════════════════════════════════════════════════════
@app.get("/api/projects")
def api_get_projects(user_id: int = Query(...)):
    projects = get_user_projects(user_id)
    return projects

@app.post("/api/projects")
def api_create_project(req: ProjectCreateRequest):
    name = req.name.strip()
    if not name:
        raise HTTPException(status_code=400, detail="Le nom du projet est obligatoire.")
    pid = create_project(req.user_id, name, req.description or "")
    return {"id": pid, "name": name, "description": req.description}

@app.get("/api/projects/{project_id}/summary")
def api_project_summary(project_id: int):
    proj = get_project_by_id(project_id)
    if not proj:
        raise HTTPException(status_code=404, detail="Projet introuvable.")

    clean_file = get_project_file(project_id, "clean")
    features_file = get_project_file(project_id, "features")
    forecast_file = get_project_file(project_id, "forecast")
    meta = read_project_meta(project_id)

    has_clean = os.path.exists(clean_file)
    has_features = os.path.exists(features_file)
    has_forecast = os.path.exists(forecast_file)
    champion_model = meta.get("selected_model") or meta.get("champion_model", "Non défini")

    clean_stats = {}
    if has_clean:
        try:
            cdf = pd.read_csv(clean_file)
            clean_stats = {
                "count": len(cdf),
                "start": str(cdf["Date"].min()) if "Date" in cdf.columns else "",
                "end": str(cdf["Date"].max()) if "Date" in cdf.columns else "",
                "freq": meta.get("freq", "M")
            }
        except Exception:
            pass

    return {
        "id": proj["id"],
        "name": proj["name"],
        "description": proj["description"],
        "created_at": proj["created_at"],
        "has_clean": has_clean,
        "has_features": has_features,
        "has_forecast": has_forecast,
        "champion_model": champion_model,
        "clean_stats": clean_stats,
        "meta": meta
    }

@app.delete("/api/projects/{project_id}")
def api_delete_project(project_id: int):
    delete_project(project_id)
    for suffix in ["raw", "clean", "features", "forecast"]:
        fp = get_project_file(project_id, suffix)
        if os.path.exists(fp):
            try:
                os.remove(fp)
            except Exception:
                pass
    meta_path = get_project_meta_path(project_id)
    if os.path.exists(meta_path):
        try:
            os.remove(meta_path)
        except Exception:
            pass
    return {"message": "Projet supprimé."}


# ═════════════════════════════════════════════════════════════════════════════
# 3. MODULE 1 : DATA INGESTION & CLEANING
# ═════════════════════════════════════════════════════════════════════════════
@app.post("/api/projects/{project_id}/data/upload")
async def api_upload_data(project_id: int, file: UploadFile = File(...)):
    try:
        content = await file.read()
        if len(content) > MAX_UPLOAD_BYTES:
            limit_mb = round(MAX_UPLOAD_BYTES / (1024 * 1024), 1)
            raise HTTPException(
                status_code=413,
                detail=f"Fichier trop volumineux (limite actuelle : {limit_mb} Mo)."
            )
        file_obj = io.BytesIO(content)
        df = load_data(file_obj, file.filename or "upload.csv")
        raw_path = get_project_file(project_id, "raw")
        df.to_csv(raw_path, index=False)
        save_project_meta(project_id, {"raw_filename": file.filename})

        columns = list(df.columns)
        head_data = df.head(8).fillna("").to_dict(orient="records")
        return {
            "filename": file.filename,
            "rows": len(df),
            "columns": columns,
            "preview": head_data,
            "guess_date": "Date" if "Date" in columns else columns[0],
            "guess_sales": "Sales" if "Sales" in columns else (columns[1] if len(columns) > 1 else columns[0]),
            "guess_freq": "M" if "monthly" in (file.filename or "").lower() else "D"
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur d'import : {str(e)}")

@app.post("/api/projects/{project_id}/data/load-demo")
def api_load_demo_data(project_id: int):
    demo_file = DEMO_CSV_PATH
    if not os.path.exists(demo_file):
        raise HTTPException(status_code=404, detail="demo_data_monthly_sales.csv introuvable.")
    df = pd.read_csv(demo_file)
    raw_path = get_project_file(project_id, "raw")
    df.to_csv(raw_path, index=False)
    save_project_meta(project_id, {"raw_filename": os.path.basename(demo_file), "is_demo": True})

    columns = list(df.columns)
    head_data = df.head(8).fillna("").to_dict(orient="records")
    return {
        "filename": os.path.basename(demo_file),
        "rows": len(df),
        "columns": columns,
        "preview": head_data,
        "guess_date": "Date",
        "guess_sales": "Sales",
        "guess_freq": "M"
    }

@app.get("/api/projects/{project_id}/data/raw-preview")
def api_get_raw_preview(project_id: int):
    raw_path = get_project_file(project_id, "raw")
    if not os.path.exists(raw_path):
        return {"has_raw": False}
    df = pd.read_csv(raw_path)
    meta = read_project_meta(project_id)
    return {
        "has_raw": True,
        "filename": meta.get("raw_filename", "Fichier importé"),
        "rows": len(df),
        "columns": list(df.columns),
        "preview": df.head(8).fillna("").to_dict(orient="records")
    }

@app.post("/api/projects/{project_id}/data/clean")
def api_clean_data(project_id: int, req: CleanRequest):
    raw_path = get_project_file(project_id, "raw")
    if not os.path.exists(raw_path):
        raise HTTPException(status_code=400, detail="Aucun fichier brut n'a été importé pour ce projet.")

    df_raw = pd.read_csv(raw_path)
    try:
        outlier_method = req.outlier_method or ("zscore" if req.handle_outliers else "none")
        clean_df, stats = clean_data(
            df_raw,
            date_col=req.date_col,
            sales_col=req.sales_col,
            freq=req.freq,
            handle_outliers=req.handle_outliers and outlier_method != "none",
            outlier_method=outlier_method,
            return_stats=True
        )
        clean_path = get_project_file(project_id, "clean")
        clean_df.to_csv(clean_path, index=False)
        save_project_meta(project_id, {
            "date_col": req.date_col,
            "sales_col": req.sales_col,
            "freq": req.freq,
            "handle_outliers": req.handle_outliers and outlier_method != "none",
            "outlier_method": outlier_method,
            "missing_fixed": stats.get("missing_fixed", 0),
            "outliers_fixed": stats.get("outliers_fixed", 0)
        })

        clean_df["Date"] = pd.to_datetime(clean_df["Date"])
        preview = clean_df.head(10).copy()
        preview["Date"] = preview["Date"].dt.strftime("%Y-%m-%d")

        return {
            "success": True,
            "obs_count": len(clean_df),
            "start_date": clean_df["Date"].min().strftime("%Y-%m-%d"),
            "end_date": clean_df["Date"].max().strftime("%Y-%m-%d"),
            "freq": req.freq,
            "outlier_method": outlier_method,
            "missing_fixed": stats.get("missing_fixed", 0),
            "outliers_fixed": stats.get("outliers_fixed", 0),
            "preview": preview.fillna("").to_dict(orient="records")
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur de nettoyage : {str(e)}")

@app.get("/api/projects/{project_id}/data/clean")
def api_get_clean_data(project_id: int):
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(clean_path):
        return {"has_clean": False}
    df = pd.read_csv(clean_path)
    df["Date"] = pd.to_datetime(df["Date"])
    meta = read_project_meta(project_id)
    preview = df.head(10).copy()
    preview["Date"] = preview["Date"].dt.strftime("%Y-%m-%d")

    return {
        "has_clean": True,
        "obs_count": len(df),
        "start_date": df["Date"].min().strftime("%Y-%m-%d"),
        "end_date": df["Date"].max().strftime("%Y-%m-%d"),
        "freq": meta.get("freq", "M"),
        "outlier_method": meta.get("outlier_method", "zscore"),
        "missing_fixed": meta.get("missing_fixed", 0),
        "outliers_fixed": meta.get("outliers_fixed", 0),
        "preview": preview.fillna("").to_dict(orient="records")
    }


# ═════════════════════════════════════════════════════════════════════════════
# 4. MODULE 2 : FEATURE ENGINEERING
# ═════════════════════════════════════════════════════════════════════════════
@app.post("/api/projects/{project_id}/features/generate")
def api_generate_features(project_id: int, req: FeatureRequest):
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(clean_path):
        raise HTTPException(status_code=400, detail="Veuillez d'abord exécuter le Module 1 (Nettoyage).")

    df_clean = pd.read_csv(clean_path)
    df_clean["Date"] = pd.to_datetime(df_clean["Date"])

    try:
        df_feat = engineer_all_features(
            df_clean,
            date_col="Date",
            sales_col="Sales",
            lags=req.lags,
            rolling_windows=req.rolling_windows
        )
        feat_path = get_project_file(project_id, "features")
        df_feat.to_csv(feat_path, index=False)
        save_project_meta(project_id, {
            "lags": req.lags,
            "rolling_windows": req.rolling_windows,
            "feature_columns": list(df_feat.columns)
        })

        preview = df_feat.head(8).copy()
        if "Date" in preview.columns:
            preview["Date"] = pd.to_datetime(preview["Date"]).dt.strftime("%Y-%m-%d")

        return {
            "success": True,
            "rows": len(df_feat),
            "columns": list(df_feat.columns),
            "preview": preview.fillna("").to_dict(orient="records")
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur Feature Engineering : {str(e)}")

@app.get("/api/projects/{project_id}/features")
def api_get_features(project_id: int):
    feat_path = get_project_file(project_id, "features")
    if not os.path.exists(feat_path):
        return {"has_features": False}
    df = pd.read_csv(feat_path)
    preview = df.head(8).copy()
    if "Date" in preview.columns:
        preview["Date"] = pd.to_datetime(preview["Date"]).dt.strftime("%Y-%m-%d")
    return {
        "has_features": True,
        "rows": len(df),
        "columns": list(df.columns),
        "preview": preview.fillna("").to_dict(orient="records")
    }


# ═════════════════════════════════════════════════════════════════════════════
# 5. MODULE 3 : HISTORICAL ANALYSIS
# ═════════════════════════════════════════════════════════════════════════════
@app.get("/api/projects/{project_id}/analysis/historical")
def api_get_historical_analysis(project_id: int):
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(clean_path):
        raise HTTPException(status_code=400, detail="Données nettoyées introuvables.")

    df = pd.read_csv(clean_path)
    df["Date"] = pd.to_datetime(df["Date"])
    df = df.sort_values("Date")

    dates = df["Date"].dt.strftime("%Y-%m-%d").tolist()
    sales = df["Sales"].tolist()

    # Yearly aggregation
    df["Year"] = df["Date"].dt.year
    df["Month"] = df["Date"].dt.month
    yearly = df.groupby("Year")["Sales"].agg(["sum", "mean"]).reset_index()

    # Monthly seasonality (average per month)
    monthly_avg = df.groupby("Month")["Sales"].mean().reset_index()

    # Metrics
    mean_val = float(df["Sales"].mean())
    std_val = float(df["Sales"].std()) if len(df) > 1 else 0.0
    min_val = float(df["Sales"].min())
    max_val = float(df["Sales"].max())
    growth = float(((df["Sales"].iloc[-1] - df["Sales"].iloc[0]) / df["Sales"].iloc[0]) * 100) if len(df) > 1 and df["Sales"].iloc[0] > 0 else 0.0

    return {
        "dates": dates,
        "sales": sales,
        "metrics": {
            "mean": round(mean_val, 2),
            "std": round(std_val, 2),
            "min": round(min_val, 2),
            "max": round(max_val, 2),
            "total_obs": len(df),
            "global_growth_pct": round(growth, 1)
        },
        "yearly": {
            "years": yearly["Year"].tolist(),
            "totals": yearly["sum"].round(2).tolist(),
            "averages": yearly["mean"].round(2).tolist()
        },
        "monthly_seasonality": {
            "months": monthly_avg["Month"].tolist(),
            "averages": monthly_avg["Sales"].round(2).tolist()
        }
    }


# ═════════════════════════════════════════════════════════════════════════════
# 6. MODULE 4 : MODEL BENCHMARKING & SELECTION
# ═════════════════════════════════════════════════════════════════════════════
@app.post("/api/projects/{project_id}/models/train")
def api_train_models(project_id: int):
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(clean_path):
        raise HTTPException(status_code=400, detail="Données nettoyées introuvables.")

    df = pd.read_csv(clean_path)
    results, champion = evaluate_all_models(df)

    serialized_results = {}
    for mname, data in results.items():
        mape_val = data["mape"]
        serialized_results[mname] = {
            "mape": round(mape_val, 2) if mape_val != float("inf") else 999.0,
            "status": "Optimum" if mape_val < 15 else ("Acceptable" if mape_val < 30 else "Inadapté")
        }

    save_project_meta(project_id, {
        "benchmark_results": serialized_results,
        "champion_model": champion,
        "selected_model": champion
    })

    return {
        "results": serialized_results,
        "champion": champion,
        "selected": champion,
        "available_models": get_available_models()
    }

@app.get("/api/projects/{project_id}/models/results")
def api_get_model_results(project_id: int):
    meta = read_project_meta(project_id)
    if "benchmark_results" not in meta:
        return {"has_models": False, "available_models": get_available_models()}
    return {
        "has_models": True,
        "results": meta["benchmark_results"],
        "champion": meta.get("champion_model", "Random Forest"),
        "selected": meta.get("selected_model", meta.get("champion_model", "Random Forest")),
        "available_models": get_available_models()
    }

@app.post("/api/projects/{project_id}/models/select")
def api_select_model(project_id: int, req: ModelSelectRequest):
    save_project_meta(project_id, {"selected_model": req.model_name})
    return {"selected_model": req.model_name}


# ═════════════════════════════════════════════════════════════════════════════
# 7. MODULE 5 : FORECAST SIMULATION & SCENARIOS
# ═════════════════════════════════════════════════════════════════════════════
@app.post("/api/projects/{project_id}/forecast/generate")
def api_generate_forecast(project_id: int, req: ForecastRequest):
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(clean_path):
        raise HTTPException(status_code=400, detail="Données nettoyées introuvables.")

    df_clean = pd.read_csv(clean_path)
    meta = read_project_meta(project_id)
    model_name = meta.get("selected_model") or meta.get("champion_model", "Random Forest")
    freq = meta.get("freq", infer_freq(df_clean["Date"]))

    try:
        fc_df = refit_and_forecast(model_name, df_clean, req.horizon, freq=freq)
        
        # Apply scenario
        mult = 1.0 + (req.scenario_pct / 100.0)
        fc_df["Scenario_Sales"] = np.round(fc_df["Baseline_Sales"] * mult, 2)
        
        # Calculate intervals (±10% to ±15% depending on horizon)
        margin = 0.08 + (np.arange(len(fc_df)) * 0.005)
        fc_df["Lower_Bound"] = np.round(np.clip(fc_df["Baseline_Sales"] * (1 - margin), a_min=0, a_max=None), 2)
        fc_df["Upper_Bound"] = np.round(fc_df["Baseline_Sales"] * (1 + margin), 2)

        forecast_path = get_project_file(project_id, "forecast")
        fc_df.to_csv(forecast_path, index=False)
        save_project_meta(project_id, {
            "forecast_horizon": req.horizon,
            "scenario_pct": req.scenario_pct
        })

        # History series
        df_clean["Date"] = pd.to_datetime(df_clean["Date"])
        hist_dates = df_clean["Date"].dt.strftime("%Y-%m-%d").tolist()
        hist_sales = df_clean["Sales"].round(2).tolist()

        fc_df["Date"] = pd.to_datetime(fc_df["Date"])
        fc_dates = fc_df["Date"].dt.strftime("%Y-%m-%d").tolist()

        return {
            "history": {"dates": hist_dates, "sales": hist_sales},
            "forecast": {
                "dates": fc_dates,
                "baseline": fc_df["Baseline_Sales"].tolist(),
                "scenario": fc_df["Scenario_Sales"].tolist(),
                "lower": fc_df["Lower_Bound"].tolist(),
                "upper": fc_df["Upper_Bound"].tolist(),
            },
            "model_name": model_name,
            "horizon": req.horizon,
            "scenario_pct": req.scenario_pct
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur de simulation : {str(e)}")

@app.get("/api/projects/{project_id}/forecast")
def api_get_forecast(project_id: int):
    fc_path = get_project_file(project_id, "forecast")
    clean_path = get_project_file(project_id, "clean")
    if not os.path.exists(fc_path) or not os.path.exists(clean_path):
        return {"has_forecast": False}

    fc_df = pd.read_csv(fc_path)
    df_clean = pd.read_csv(clean_path)
    meta = read_project_meta(project_id)

    hist_dates = pd.to_datetime(df_clean["Date"]).dt.strftime("%Y-%m-%d").tolist()
    hist_sales = df_clean["Sales"].round(2).tolist()
    fc_dates = pd.to_datetime(fc_df["Date"]).dt.strftime("%Y-%m-%d").tolist()

    return {
        "has_forecast": True,
        "history": {"dates": hist_dates, "sales": hist_sales},
        "forecast": {
            "dates": fc_dates,
            "baseline": fc_df["Baseline_Sales"].tolist(),
            "scenario": fc_df["Scenario_Sales"].tolist(),
            "lower": fc_df.get("Lower_Bound", fc_df["Baseline_Sales"] * 0.9).tolist(),
            "upper": fc_df.get("Upper_Bound", fc_df["Baseline_Sales"] * 1.1).tolist(),
        },
        "model_name": meta.get("selected_model", "Champion"),
        "horizon": meta.get("forecast_horizon", len(fc_df)),
        "scenario_pct": meta.get("scenario_pct", 0.0)
    }


# ═════════════════════════════════════════════════════════════════════════════
# 8. MODULE 6 : INSIGHTS & EXPORTS
# ═════════════════════════════════════════════════════════════════════════════
@app.get("/api/projects/{project_id}/insights")
def api_get_insights(project_id: int):
    clean_path = get_project_file(project_id, "clean")
    fc_path = get_project_file(project_id, "forecast")
    if not os.path.exists(clean_path) or not os.path.exists(fc_path):
        raise HTTPException(status_code=400, detail="Données de prévision incomplètes.")

    df_hist = pd.read_csv(clean_path)
    df_fc = pd.read_csv(fc_path)
    meta = read_project_meta(project_id)
    model_name = meta.get("selected_model", "Champion")
    bench = meta.get("benchmark_results", {})
    mape = bench.get(model_name, {}).get("mape", 12.5)

    recos = generate_recommendations(df_hist, df_fc, mape, model_name)
    return {"insights": [{"title": title, "desc": desc} for title, desc in recos]}

@app.get("/api/projects/{project_id}/export/csv")
def api_export_csv(project_id: int):
    fc_path = get_project_file(project_id, "forecast")
    if not os.path.exists(fc_path):
        raise HTTPException(status_code=404, detail="Prévisions introuvables.")
    proj = get_project_by_id(project_id)
    pname = safe_filename(proj["name"] if proj else f"projet_{project_id}")
    return FileResponse(
        fc_path,
        media_type="text/csv",
        filename=f"{pname}_previsions.csv"
    )

@app.get("/api/projects/{project_id}/export/excel")
def api_export_excel(project_id: int):
    clean_path = get_project_file(project_id, "clean")
    fc_path = get_project_file(project_id, "forecast")
    if not os.path.exists(clean_path) or not os.path.exists(fc_path):
        raise HTTPException(status_code=404, detail="Fichiers incomplets pour l'export.")

    proj = get_project_by_id(project_id)
    pname = safe_filename(proj["name"] if proj else f"projet_{project_id}")
    feat_path = get_project_file(project_id, "features")
    meta = read_project_meta(project_id)

    df_clean = pd.read_csv(clean_path)
    df_fc = pd.read_csv(fc_path)

    output = io.BytesIO()
    with pd.ExcelWriter(output, engine="openpyxl") as writer:
        df_clean.to_excel(writer, index=False, sheet_name="Historique_Nettoye")
        df_fc.to_excel(writer, index=False, sheet_name="Previsions_Futures")
        if os.path.exists(feat_path):
            pd.read_csv(feat_path).to_excel(writer, index=False, sheet_name="Variables_Temporelles")
        bench = meta.get("benchmark_results", {})
        if bench:
            bench_rows = [
                {"Modele": k, "MAPE_%": v.get("mape"), "Statut": v.get("status")}
                for k, v in bench.items()
            ]
            pd.DataFrame(bench_rows).to_excel(writer, index=False, sheet_name="Benchmark_Modeles")
    output.seek(0)

    return StreamingResponse(
        output,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f'attachment; filename="{pname}_Rapport_Global.xlsx"'}
    )


# ═════════════════════════════════════════════════════════════════════════════
# 9. MODULE 7 : ADMIN CONSOLE (RESTRICTED)
# ═════════════════════════════════════════════════════════════════════════════
@app.get("/api/admin/stats")
def api_admin_stats(user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    return get_db_stats()

@app.get("/api/admin/users")
def api_admin_get_users(user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    return get_all_users()

@app.post("/api/admin/users")
def api_admin_create_user(req: AdminUserCreate, user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    uid = create_user(req.username.strip(), req.password, role=req.role)
    if not uid:
        raise HTTPException(status_code=409, detail="Ce nom d'utilisateur existe déjà.")
    return {"id": uid, "username": req.username, "role": req.role}

@app.put("/api/admin/users/{target_id}/role")
def api_admin_update_role(target_id: int, req: AdminRoleUpdate, user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    if target_id == user_id and req.role != "admin":
        raise HTTPException(status_code=400, detail="Impossible de rétrograder votre propre compte actif.")
    update_user_role(target_id, req.role)
    return {"id": target_id, "role": req.role}

@app.put("/api/admin/users/{target_id}/password")
def api_admin_update_password(target_id: int, req: AdminPasswordUpdate, user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    update_user_password(target_id, req.password)
    return {"id": target_id, "message": "Mot de passe mis à jour."}

@app.delete("/api/admin/users/{target_id}")
def api_admin_delete_user(target_id: int, user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    if target_id == user_id:
        raise HTTPException(status_code=400, detail="Impossible de supprimer votre propre compte administrateur en cours d'utilisation.")
    delete_user(target_id)
    return {"message": "Utilisateur supprimé."}

@app.get("/api/admin/projects")
def api_admin_get_projects(user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    return get_all_projects_admin()

@app.post("/api/admin/vacuum")
def api_admin_vacuum(user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    result = vacuum_database()
    return {"integrity": result}

@app.get("/api/admin/backup-db")
def api_admin_backup_db(user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    if not os.path.exists(DB_PATH):
        raise HTTPException(status_code=404, detail="Fichier base de données introuvable.")
    return FileResponse(DB_PATH, media_type="application/x-sqlite3", filename="sales_forecasting_backup.db")

@app.get("/api/admin/table/{table_name}")
def api_admin_table_preview(table_name: str, user_id: int = Query(...)):
    user = get_user_by_id(user_id)
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Accès réservé aux administrateurs.")
    if table_name not in ["users", "projects"]:
        raise HTTPException(status_code=400, detail="Table invalide.")
    
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        c = conn.cursor()
        if table_name == "users":
            c.execute("SELECT id, username, role, created_at FROM users LIMIT 100")
        else:
            c.execute("SELECT id, user_id, name, description, created_at FROM projects LIMIT 100")
        rows = [dict(r) for r in c.fetchall()]
    return {"table": table_name, "rows": rows}


# ═════════════════════════════════════════════════════════════════════════════
# 10. SPA ROOT HTML SERVING
# ═════════════════════════════════════════════════════════════════════════════
@app.get("/", response_class=HTMLResponse)
def serve_index():
    index_path = os.path.join(TEMPLATES_DIR, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        return f.read()

