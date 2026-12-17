# Document Management API with AI Summarization

A modular RESTful API built with Python, FastAPI, and PostgreSQL for managing documents and generating automatic AI summaries via the Groq API.

## Features

- **Full CRUD API:** Create, retrieve (all or by ID), update, and delete documents.
- **AI Summarization:** Generates and stores 2-sentence document summaries using Groq's `openai/gpt-oss-120b` model via the OpenAI Python SDK.
- **Modular Architecture:** Clean separation of concerns across routing (`main.py`), data validation (`schemas.py`), database queries (`crud.py`), connection management (`database.py`), and external AI calls (`ai_service.py`).
- **Safe Database Handling:** Parameterized SQL queries (SQL injection protection) and `psycopg` 3 context managers (`with` blocks) for automatic commits, rollbacks, and connection cleanup.
- **Standardized Error Handling:** Proper HTTP status codes (`201 Created`, `404 Not Found`, `422 Unprocessable Entity`, `502 Bad Gateway`).
- **Interactive Docs:** Auto-generated Swagger UI available out of the box.

## Project Structure

```text
document-api/
├── main.py                # FastAPI routes & HTTP error handling
├── schemas.py             # Pydantic request validation models
├── crud.py                # PostgreSQL queries (Repository layer)
├── database.py            # PostgreSQL connection factory
├── ai_service.py          # Groq AI client & summarization logic
├── requirements.txt       # Project dependencies
├── DEVELOPMENT_GUIDE.md   # Personal backend engineering reference
└── .env                   # Environment secrets (not tracked in Git)
```

## Tech Stack

- **Language:** Python 3.12
- **Framework:** FastAPI & Uvicorn
- **Validation:** Pydantic v2
- **Database:** PostgreSQL (`psycopg` 3)
- **AI Integration:** OpenAI Python SDK (configured for Groq API)
- **Config:** `python-dotenv`

## API Endpoints

| Method | Endpoint | Description | Success Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check | `200 OK` |
| `GET` | `/documents` | Retrieve all documents (with summaries) | `200 OK` |
| `GET` | `/documents/{doc_id}` | Retrieve a single document by ID | `200 OK` |
| `POST` | `/documents` | Create a new document | `201 Created` |
| `PUT` | `/documents/{doc_id}` | Update an existing document's title and content | `200 OK` |
| `DELETE` | `/documents/{doc_id}` | Delete a document by ID | `200 OK` |
| `POST` | `/documents/{doc_id}/summarize` | Generate and save an AI summary for a document | `200 OK` |

## Installation & Setup

### 1. Clone the repository
```bash
git clone [https://github.com/debashis-dey-78/document-api.git](https://github.com/debashis-dey-78/document-api.git)
cd document-api
```

### 2. Create and activate a virtual environment
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure environment variables
Create a `.env` file in the root directory:
```env
DB_NAME=document_api_db
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
GROQ_API_KEY=your_groq_api_key
```

### 5. Set up the PostgreSQL table
Run the following SQL inside your `document_api_db` database:
```sql
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT,
    summary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. Run the server
```bash
python -m uvicorn main:app --reload
```

### 7. Explore the API
Open Swagger UI in your browser at `http://127.0.0.1:8000/docs`.