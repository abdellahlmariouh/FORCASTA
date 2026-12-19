import pandas as pd
import numpy as np


def load_data(file_obj, filename):
    """Loads a CSV or Excel file into a Pandas DataFrame."""
    ext = (filename or "").lower()
    if ext.endswith(".csv"):
        # Trying common separators and encodings
        try:
            df = pd.read_csv(file_obj)
            if len(df.columns) == 1:
                file_obj.seek(0)
                df = pd.read_csv(file_obj, sep=";")
        except Exception as e:
            raise ValueError(f"Erreur de lecture CSV : {e}")
    elif ext.endswith(".xlsx"):
        df = pd.read_excel(file_obj)
    elif ext.endswith(".xls"):
        raise ValueError("Format .xls hérité non supporté. Veuillez convertir le fichier en .xlsx ou .csv.")
    else:
        raise ValueError("Format de fichier non supporté. Utilisez CSV ou Excel (.xlsx).")
    return df


def clean_data(df, date_col, sales_col, freq="D", handle_outliers=True, outlier_method="zscore", return_stats=False):
    """
    Cleans the dataframe: parses dates, sorts, handles missing values and outliers.
    Supports outlier_method: 'zscore', 'iqr', 'isolation_forest', or 'none'.
    """
    # 1. Select and rename columns for consistency
    df = df[[date_col, sales_col]].copy()
    df.columns = ["Date", "Sales"]

    # 2. Parse dates
    df["Date"] = pd.to_datetime(df["Date"], errors="coerce")
    df = df.dropna(subset=["Date"])  # Drop rows with invalid dates

    # Ensure sales are numeric
    df["Sales"] = pd.to_numeric(df["Sales"], errors="coerce").fillna(0)

    # 3. Sort by date
    df = df.sort_values("Date")

    # 4. Aggregate duplicates (sum sales if multiple transactions on the same date)
    df = df.groupby("Date", as_index=False)["Sales"].sum()

    # 5. Set Date as index for resampling
    df.set_index("Date", inplace=True)

    # 6. Resample to fill missing dates and interpolate
    pandas_freq = "ME" if freq == "M" else freq
    df = df.resample(pandas_freq).sum()

    # Replace 0s with NaN for interpolation (assuming 0 means missing data in continuous periods)
    df["Sales"] = df["Sales"].replace(0, np.nan)
    missing_fixed = int(df["Sales"].isna().sum())
    df["Sales"] = df["Sales"].interpolate(method="time")
    df["Sales"] = df["Sales"].fillna(0)  # Fill remaining NaNs (e.g., at the start) with 0

    # 7. Outlier Detection
    outliers_fixed = 0
    method = (outlier_method or "zscore").lower()
    if handle_outliers and method != "none" and len(df) >= 4:
        original = df["Sales"].copy()

        if method == "iqr":
            q1 = df["Sales"].quantile(0.25)
            q3 = df["Sales"].quantile(0.75)
            iqr = q3 - q1
            if iqr > 0:
                lower_bound = max(0.0, q1 - 1.5 * iqr)
                upper_bound = q3 + 1.5 * iqr
                df["Sales"] = np.clip(df["Sales"], lower_bound, upper_bound)
        elif method == "isolation_forest":
            try:
                from sklearn.ensemble import IsolationForest
                iso = IsolationForest(contamination=0.05, random_state=42)
                preds = iso.fit_predict(df[["Sales"]].values)
                mask = preds == -1
                if mask.any():
                    median_val = float(df.loc[~mask, "Sales"].median()) if (~mask).any() else float(df["Sales"].median())
                    q1 = df["Sales"].quantile(0.25)
                    q3 = df["Sales"].quantile(0.75)
                    iqr = q3 - q1
                    lower = max(0.0, q1 - 1.5 * iqr) if iqr > 0 else 0.0
                    upper = q3 + 1.5 * iqr if iqr > 0 else median_val
                    df.loc[mask, "Sales"] = np.clip(df.loc[mask, "Sales"], lower, upper)
            except Exception:
                # Fallback to Z-score capping
                mean = df["Sales"].mean()
                std = df["Sales"].std()
                if std > 0:
                    df["Sales"] = np.clip(df["Sales"], max(0.0, mean - 3 * std), mean + 3 * std)
        else:
            # Default: Z-Score capping (3 standard deviations)
            mean = df["Sales"].mean()
            std = df["Sales"].std()
            if std > 0:
                upper_bound = mean + 3 * std
                lower_bound = max(0.0, mean - 3 * std)
                df["Sales"] = np.clip(df["Sales"], lower_bound, upper_bound)

        outliers_fixed = int((np.abs(df["Sales"] - original) > 1e-9).sum())

    result_df = df.reset_index()
    if return_stats:
        return result_df, {
            "missing_fixed": missing_fixed,
            "outliers_fixed": outliers_fixed,
            "outlier_method": method if handle_outliers else "none"
        }
    return result_df
