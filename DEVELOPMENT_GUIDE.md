# Python Backend Development Guide

## 1. Connecting & Cursors
# Get the connection
conn = get_db_connection()

# The cursor is the object that actually executes the SQL.
cur = conn.cursor()

## 2. Executing SQL
# For simple SELECTs:
cur.execute("SELECT id, title, content FROM documents;")
rows = cur.fetchall() # Returns a list of tuples (e.g., [(1, "Fruit", "mango")])

# For INSERTs/UPDATEs (NEVER use f-strings! Use %s):
cur.execute(
    "INSERT INTO documents (title) VALUES (%s) RETURNING id;", 
    (title,)
)
new_id = cur.fetchone()[0] # Grabs the first column of the first row (the ID)

## 3. Saving Data & Cleanup
conn.commit() # MUST be called after INSERT, UPDATE, or DELETE to save changes.
cur.close() # Always close the cursor
conn.close() # Always close the connection

---

## 4. Environment Management (The "Pro" Setup)

### The Golden Rule of Python
**NEVER** use `sudo apt install` for Python packages. It installs them globally on Linux, which will conflict with your project's `.venv`. Always use `pip` inside an activated venv.

### Rebuilding a Virtual Environment
If you ever rename your project folder, or if your environment gets corrupted, rebuild it:
deactivate
rm -rf .venv
python3 -m venv .venv
source .venv/bin/activate

### Managing Dependencies
# Auto-generate requirements.txt based on imports
pipreqs 

# Or, freeze exact current package versions
pip freeze > requirements.txt

# Install all packages from requirements.txt
pip install -r requirements.txt

---

## 5. Running the FastAPI Server

### Starting Uvicorn (with auto-reload)
Run this from your project root folder (where `main.py` lives), inside your activated `.venv`:
python -m uvicorn main:app --reload

*(Pro-tip: Using `python -m` forces Linux to use the Python inside your `.venv`, preventing path errors).*

### Accessing the Swagger UI (Interactive Docs)
Once the server is running, open your browser and go to:
http://127.0.0.1:8000/docs

### Stopping the Server
Go to the terminal where Uvicorn is running and press: CTRL + C

---

## 6. Git and GitHub (Version Control)

### The Golden Rule
**NEVER** upload your `.env`, `.venv`, or `__pycache__` folders to GitHub. Ensure your `.gitignore` file is created and lists them before running `git add .`.

### 1. First-Time Setup (Run once per computer)
git config --global user.name "Your Name"
git config --global user.email "your_email@example.com"

### 2. Initialize a New Repository
git init
git branch -M main  # Renames the default 'master' branch to 'main'

### 3. The Daily Workflow (Save and Upload)
# 1. See what files have been changed
git status

# 2. Stage all changes (prepare them for the snapshot)
git add .

# 3. Save the snapshot with a descriptive message
git commit -m "Describe what you changed here"

# 4. Upload to GitHub
git push

### 4. Connecting Local to GitHub (Run once per project)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main

---

## 7. AI Integration (Groq API)

### Why Groq?
Groq offers a free API tier that runs open-source models incredibly fast. It is compatible with the OpenAI Python library, so the code looks exactly like standard OpenAI code, but is completely free for development.

### Setup
1. Get a free API key from console.groq.com.
2. Add it to `.env` as `GROQ_API_KEY=gsk_...`
3. Install the library: `pip install openai`

### The Code Pattern
import os
import openai
from dotenv import load_dotenv

load_dotenv()

# Point the OpenAI client to Groq's base URL
client = openai.OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key=os.getenv("GROQ_API_KEY")
)

# Generate a response
response = client.chat.completions.create(
    model="openai/gpt-oss-120b", # Current free model on Groq (as of late 2026)
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Summarize this text..."}
    ]
)

summary = response.choices[0].message.content

### Important Lessons Learned
- **Model names change:** AI providers deprecate models frequently. If you get a `404 NotFoundError`, check the provider's documentation for the latest model name.
- **Always load dotenv:** If you use `os.getenv()` in a file, you **must** import and call `load_dotenv()` at the top of that exact file. Python processes files individually.

---

## 8. Terminal, Git & Database Inspection Commands

### Folder & File Inspection (Linux)
# Print Working Directory (shows your exact current folder path)
pwd

# List all files with details, including hidden dotfiles (.env, .git, .venv)
ls -la

# Print the full contents of a file directly in the terminal
cat main.py

# Print a custom text label (useful as a divider when chaining commands)
echo "=== CHECKING PYTHON ==="

# Chain commands: '&&' runs the next command ONLY if the previous one succeeded
pwd && ls -la

### Checking Python & Environment Secrets Safely
# Confirm which Python executable is active (should point inside .venv/bin/python)
which python

# Check the exact Python version running
python --version

# Inspect ONLY the variable names in .env (hides passwords & API keys)
# -d= splits each line at '=', -f1 keeps only the 1st column (the key name)
cut -d= -f1 .env

### Compact Git Inspection
# Short status view (blank output means your working tree is completely clean)
git status -s

# View the last 5 commits in compact one-line format (hash + message)
git log --oneline -n 5

### One-Line PostgreSQL Inspection (Without Entering Interactive Shell)
# Run a single SQL/psql command with '-c' and immediately return to bash
# '\d documents' shows table columns, data types, defaults, and primary key/indexes
sudo -u postgres psql -d document_api_db -c "\d documents"