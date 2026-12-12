# Psycopg 3 & FastAPI Cheat Sheet

## 1. Connecting
conn = get_db_connection()

## 2. The Cursor
cur = conn.cursor() # The cursor is the object that actually executes the SQL.

## 3. Executing SQL
# For simple SELECTs:
cur.execute("SELECT id, title, content FROM documents;")
rows = cur.fetchall() # Returns a list of tuples (e.g., [(1, "Fruit", "mango")])

# For INSERTs/UPDATEs (NEVER use f-strings! Use %s):
cur.execute("INSERT INTO documents (title) VALUES (%s) RETURNING id;", (title,))
new_id = cur.fetchone()[0] # Grabs the first column of the first row (the ID)

## 4. Saving Data
conn.commit() # MUST be called after INSERT, UPDATE, or DELETE to save changes.

## 5. Cleanup
cur.close() # Always close the cursor
conn.close() # Always close the connection

## 6. Environment Management (The "Pro" Setup)

### The Golden Rule of Python
**NEVER** use `sudo apt install` for Python packages. It installs them globally on Linux, which will conflict with your project's `.venv`. Always use `pip` inside an activated venv.

### Rebuilding a Virtual Environment
If you ever rename your project folder, or if your environment gets corrupted, rebuild it. It takes 3 seconds:
```bash
deactivate
rm -rf .venv
python3 -m venv .venv
source .venv/bin/activate
pipreqs
pip install -r requirements.txt
pip freeze > requirements.txt


## 7. Running the FastAPI Server

### Starting Uvicorn (with auto-reload)
Run this from your project root folder (where `main.py` lives), inside your activated `.venv`:
```bash
python -m uvicorn main:app --reload