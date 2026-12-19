import sqlite3
import os
import shutil
import bcrypt

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IS_VERCEL = bool(os.environ.get("VERCEL") or os.environ.get("VERCEL_ENV"))

if IS_VERCEL:
    RUNTIME_DIR = os.environ.get("FORCASTA_RUNTIME_DIR", "/tmp/forcasta")
    DEFAULT_DB_PATH = os.path.join(RUNTIME_DIR, "sales_forecasting.db")
    DEFAULT_STORAGE_DIR = os.path.join(RUNTIME_DIR, "data_storage")
else:
    RUNTIME_DIR = BASE_DIR
    DEFAULT_DB_PATH = os.path.join(BASE_DIR, "database", "sales_forecasting.db")
    DEFAULT_STORAGE_DIR = os.path.join(BASE_DIR, "data_storage")

DB_PATH = os.environ.get("FORCASTA_DB_PATH", DEFAULT_DB_PATH)
DATA_STORAGE_DIR = os.environ.get("FORCASTA_DATA_DIR", DEFAULT_STORAGE_DIR)
BUNDLED_DB_PATH = os.path.join(BASE_DIR, "database", "sales_forecasting.db")


def _ensure_runtime_dirs():
    """Creates writable database and storage directories (handles Vercel /tmp seeding)."""
    db_dir = os.path.dirname(os.path.abspath(DB_PATH))
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)
    os.makedirs(DATA_STORAGE_DIR, exist_ok=True)

    # On Vercel, seed /tmp DB from bundled DB if available on cold start
    if IS_VERCEL and not os.path.exists(DB_PATH) and os.path.exists(BUNDLED_DB_PATH):
        try:
            shutil.copy2(BUNDLED_DB_PATH, DB_PATH)
        except Exception:
            pass


def get_connection():
    """Returns a connection to the SQLite database."""
    _ensure_runtime_dirs()
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Initializes the database schema for users and projects."""
    _ensure_runtime_dirs()
    with get_connection() as conn:
        cursor = conn.cursor()

        # Create users table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        # Create projects table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS projects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY(user_id) REFERENCES users(id)
            )
        """)

        conn.commit()

        # Ensure default Master Admin exists with valid password
        cursor.execute("SELECT id, password_hash FROM users WHERE username = 'admin'")
        admin_row = cursor.fetchone()
        if not admin_row:
            admin_hash = get_password_hash("admin123")
            cursor.execute(
                "INSERT INTO users (username, password_hash, role) VALUES ('admin', ?, 'admin')",
                (admin_hash,)
            )
            conn.commit()
        else:
            if not verify_password("admin123", admin_row["password_hash"]):
                new_hash = get_password_hash("admin123")
                cursor.execute(
                    "UPDATE users SET password_hash = ?, role = 'admin' WHERE username = 'admin'",
                    (new_hash,)
                )
                conn.commit()

        # Ensure default User account exists with valid password
        cursor.execute("SELECT id, password_hash FROM users WHERE username = 'user'")
        user_row = cursor.fetchone()
        if not user_row:
            user_hash = get_password_hash("user123")
            cursor.execute(
                "INSERT INTO users (username, password_hash, role) VALUES ('user', ?, 'user')",
                (user_hash,)
            )
            conn.commit()
        else:
            if not verify_password("user123", user_row["password_hash"]):
                new_user_hash = get_password_hash("user123")
                cursor.execute(
                    "UPDATE users SET password_hash = ?, role = 'user' WHERE username = 'user'",
                    (new_user_hash,)
                )
                conn.commit()


def verify_password(plain_password, hashed_password):
    """Verifies a plain-text password against a bcrypt hash."""
    if not hashed_password or not plain_password:
        return False
    try:
        pwd_bytes = str(plain_password).encode("utf-8")[:72]
        hash_bytes = str(hashed_password).strip().encode("utf-8")
        return bcrypt.checkpw(pwd_bytes, hash_bytes)
    except Exception:
        return False


def get_password_hash(password):
    """Generates a bcrypt hash for a password (truncated to 72 bytes)."""
    pwd_bytes = str(password).encode("utf-8")[:72]
    salt = bcrypt.gensalt(rounds=10)
    return bcrypt.hashpw(pwd_bytes, salt).decode("utf-8")


def create_user(username, password, role="user"):
    """Creates a new user. Returns user_id if successful, None if username exists."""
    password_hash = get_password_hash(password)
    try:
        with get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)",
                (username, password_hash, role),
            )
            conn.commit()
            return cursor.lastrowid
    except sqlite3.IntegrityError:
        return None


def verify_user(username, password):
    """Verifies user credentials. Returns user dict if valid, None otherwise."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT id, username, password_hash, role FROM users WHERE username = ?",
            (username,),
        )
        user = cursor.fetchone()

        if user and verify_password(password, user["password_hash"]):
            return dict(user)
    return None


def create_project(user_id, name, description=""):
    """Creates a new project for a specific user."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO projects (user_id, name, description) VALUES (?, ?, ?)",
            (user_id, name, description),
        )
        conn.commit()
        return cursor.lastrowid


def get_user_projects(user_id):
    """Retrieves all projects for a specific user."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT id, name, description, created_at FROM projects WHERE user_id = ? ORDER BY created_at DESC",
            (user_id,),
        )
        return [dict(row) for row in cursor.fetchall()]


def delete_project(project_id: int):
    """Deletes a project from the DB and all its associated disk artifacts."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM projects WHERE id = ?", (project_id,))
        conn.commit()

    # Clean up associated files in DATA_STORAGE_DIR
    if os.path.exists(DATA_STORAGE_DIR):
        prefix = f"project_{project_id}"
        for fname in os.listdir(DATA_STORAGE_DIR):
            if fname.startswith(f"{prefix}_") or fname.startswith(f"{prefix}."):
                try:
                    os.remove(os.path.join(DATA_STORAGE_DIR, fname))
                except Exception:
                    pass
    return True


def get_user_by_id(user_id: int):
    """Retrieves a user by their unique primary key ID."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT id, username, role FROM users WHERE id = ?",
            (user_id,),
        )
        user = cursor.fetchone()
        return dict(user) if user else None


def get_project_by_id(project_id: int):
    """Retrieves a single project by its ID."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT id, user_id, name, description, created_at FROM projects WHERE id = ?",
            (project_id,),
        )
        proj = cursor.fetchone()
        return dict(proj) if proj else None


def get_all_users():
    """Retrieves all users with their project counts and creation dates."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            SELECT u.id, u.username, u.role, u.created_at, COUNT(p.id) as project_count
            FROM users u
            LEFT JOIN projects p ON u.id = p.user_id
            GROUP BY u.id
            ORDER BY u.id ASC
        """)
        return [dict(row) for row in cursor.fetchall()]


def update_user_role(user_id: int, role: str):
    """Updates user's authorization role ('admin' or 'user')."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("UPDATE users SET role = ? WHERE id = ?", (role, user_id))
        conn.commit()
        return cursor.rowcount > 0


def update_user_password(user_id: int, new_password: str):
    """Hashes and updates user's password."""
    password_hash = get_password_hash(new_password)
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("UPDATE users SET password_hash = ? WHERE id = ?", (password_hash, user_id))
        conn.commit()
        return cursor.rowcount > 0


def delete_user(user_id: int):
    """Deletes a user, all their projects, and associated data files."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM projects WHERE user_id = ?", (user_id,))
        pids = [row["id"] for row in cursor.fetchall()]
        for pid in pids:
            for suffix in ["_raw.csv", "_clean.csv", "_features.csv", "_forecast.csv", "_meta.json", "_report.xlsx"]:
                fpath = os.path.join(DATA_STORAGE_DIR, f"project_{pid}{suffix}")
                if os.path.exists(fpath):
                    try:
                        os.remove(fpath)
                    except Exception:
                        pass
        cursor.execute("DELETE FROM projects WHERE user_id = ?", (user_id,))
        cursor.execute("DELETE FROM users WHERE id = ?", (user_id,))
        conn.commit()
        return cursor.rowcount > 0


def get_all_projects_admin():
    """Retrieves all projects across all users for admin inspection."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            SELECT p.id, p.name, p.description, p.created_at, p.user_id, u.username as owner_username
            FROM projects p
            JOIN users u ON p.user_id = u.id
            ORDER BY p.created_at DESC
        """)
        return [dict(row) for row in cursor.fetchall()]


def get_db_stats():
    """Returns database size, record counts, and storage metrics."""
    _ensure_runtime_dirs()
    db_size = os.path.getsize(DB_PATH) if os.path.exists(DB_PATH) else 0
    storage_files = 0
    storage_size = 0
    if os.path.exists(DATA_STORAGE_DIR):
        for f in os.listdir(DATA_STORAGE_DIR):
            fp = os.path.join(DATA_STORAGE_DIR, f)
            if os.path.isfile(fp):
                storage_files += 1
                storage_size += os.path.getsize(fp)

    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM users")
        user_count = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM projects")
        project_count = cursor.fetchone()[0]
        cursor.execute("PRAGMA page_count")
        page_count = cursor.fetchone()[0]
        cursor.execute("PRAGMA page_size")
        page_size = cursor.fetchone()[0]

    return {
        "db_size_bytes": db_size,
        "db_size_formatted": f"{db_size / 1024:.1f} KB" if db_size < 1024*1024 else f"{db_size / (1024*1024):.2f} MB",
        "user_count": user_count,
        "project_count": project_count,
        "total_users": user_count,
        "total_projects": project_count,
        "sqlite_version": f"SQLite {sqlite3.sqlite_version}",
        "storage_files": storage_files,
        "storage_size_formatted": f"{storage_size / 1024:.1f} KB" if storage_size < 1024*1024 else f"{storage_size / (1024*1024):.2f} MB",
        "storage_mode": "vercel-tmp" if IS_VERCEL else "local",
        "persistent_storage": not IS_VERCEL,
        "sqlite_pages": page_count,
        "sqlite_page_size": page_size,
    }


def vacuum_database():
    """Runs VACUUM and PRAGMA integrity_check on the SQLite DB."""
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("PRAGMA integrity_check")
        integrity = cursor.fetchone()[0]
        cursor.execute("VACUUM")
        conn.commit()
    return integrity


def reset_all_users_and_create_admin(admin_username="admin", admin_password="admin123"):
    """
    Supprime tous les utilisateurs et projets existants, et crée le compte administrateur maître.
    """
    with get_connection() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM projects")
        cursor.execute("DELETE FROM users")
        try:
            cursor.execute("DELETE FROM sqlite_sequence WHERE name IN ('users', 'projects')")
        except Exception:
            pass
        conn.commit()

    if os.path.exists(DATA_STORAGE_DIR):
        for f in os.listdir(DATA_STORAGE_DIR):
            fp = os.path.join(DATA_STORAGE_DIR, f)
            if os.path.isfile(fp):
                try:
                    os.remove(fp)
                except Exception:
                    pass

    admin_id = create_user(admin_username, admin_password, role="admin")
    return admin_id


# Initialize database on module load
init_db()

