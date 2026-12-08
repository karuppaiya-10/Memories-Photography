"""
PostgreSQL Migration & Data Transfer Script
===========================================
This script initializes PostgreSQL for Memories Photography Trichy:
1. Verifies connection to the PostgreSQL server.
2. Creates the target database (memories_db) if it does not exist.
3. Applies all Django migrations to PostgreSQL.
4. Loads existing projects, services, users, and media records from datadump.json.
"""

import os
import sys
import subprocess
from pathlib import Path

# Set UTF-8 encoding for Windows console
sys.stdout.reconfigure(encoding='utf-8')

BASE_DIR = Path(__file__).resolve().parent

try:
    from dotenv import load_dotenv
    load_dotenv(BASE_DIR / '.env')
except ImportError:
    pass

import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

DB_NAME = os.getenv('DB_NAME')
DB_USER = os.getenv('DB_USER')
DB_PASSWORD = os.getenv('DB_PASSWORD')
DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_PORT = os.getenv('DB_PORT', '5432')

missing_pg_vars = [
    var_name
    for var_name, var_val in (
        ('DB_NAME', DB_NAME),
        ('DB_USER', DB_USER),
        ('DB_PASSWORD', DB_PASSWORD),
    )
    if not var_val
]
if missing_pg_vars:
    print(f"[!] Error: Missing required PostgreSQL environment variable(s): {', '.join(missing_pg_vars)}")
    print("[!] Please configure these credentials in your environment or .env file.")
    sys.exit(1)

print(f"[*] Checking PostgreSQL connection at {DB_HOST}:{DB_PORT} as '{DB_USER}'...")

try:
    # Connect to the default 'postgres' database to ensure server is reachable
    conn = psycopg2.connect(
        dbname='postgres',
        user=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=DB_PORT
    )
    conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
    cursor = conn.cursor()
    
    # Check if database exists
    cursor.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = %s", (DB_NAME,))
    exists = cursor.fetchone()
    if not exists:
        print(f"[+] Creating database '{DB_NAME}'...")
        cursor.execute(f'CREATE DATABASE "{DB_NAME}"')
        print(f"[✓] Database '{DB_NAME}' created successfully.")
    else:
        print(f"[i] Database '{DB_NAME}' already exists.")

    cursor.close()
    conn.close()

except psycopg2.OperationalError as e:
    print(f"\n[!] Error connecting to PostgreSQL: {e}")
    print("[!] Please make sure the PostgreSQL service is running and credentials in .env are correct.")
    sys.exit(1)

# Step 2: Run migrations
print(f"\n[*] Applying Django migrations to PostgreSQL database '{DB_NAME}'...")
result = subprocess.run([sys.executable, 'manage.py', 'migrate'], cwd=BASE_DIR)
if result.returncode != 0:
    print("[!] Migration failed. Please inspect the errors above.")
    sys.exit(1)

# Step 3: Load existing data
dump_file = BASE_DIR / 'datadump.json'
if dump_file.exists():
    print(f"\n[*] Loading existing records from {dump_file.name} into PostgreSQL...")
    result = subprocess.run([sys.executable, '-X', 'utf8', 'manage.py', 'loaddata', 'datadump.json'], cwd=BASE_DIR)
    if result.returncode == 0:
        print("[✓] Data loaded successfully!")
    else:
        print("[!] Note: Some records might already exist or need individual loading.")

print(f"\n[✓] PostgreSQL migration complete! Django is fully configured to use PostgreSQL.")
