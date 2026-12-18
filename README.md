# Document Summarizer

A full-stack web application for creating, managing, and summarizing documents with AI.

- **Live App:** [https://document-summarizer-eosin.vercel.app](https://document-summarizer-eosin.vercel.app)
- **Live API Docs:** [https://document-summarizer-api-c11o.onrender.com/docs](https://document-summarizer-api-c11o.onrender.com/docs)

*(Note: The backend is hosted on Render's free tier and sleeps after 15 minutes of inactivity. The first request after a break may take 30–50 seconds to wake up.)*

## Features

- Create, view, edit, and delete documents.
- Generate and regenerate AI summaries for any document using Groq.
- Persistent cloud storage in PostgreSQL.
- Interactive Swagger API documentation.

## Tech Stack

- **Frontend:** React, Vite (hosted on Vercel)
- **Backend:** Python, FastAPI, `psycopg` 3 (hosted on Render)
- **Database:** PostgreSQL (hosted on Neon)
- **AI:** Groq API (via the `openai` Python SDK)

## Project Structure

```text
document-summarizer/
├── backend/       # FastAPI server, database connection, and AI integration
└── frontend/      # React + Vite web interface
```

## API Endpoints

- `GET /documents` — Retrieve all documents
- `POST /documents` — Create a new document
- `PUT /documents/{doc_id}` — Update an existing document
- `DELETE /documents/{doc_id}` — Delete a document
- `POST /documents/{doc_id}/summarize` — Generate and save an AI summary

## Local Setup

### 1. Clone the repository

```bash
git clone [https://github.com/debashis-dey-78/document-summarizer.git](https://github.com/debashis-dey-78/document-summarizer.git)
cd document-summarizer
```

### 2. Set up the database

Create a `documents` table in PostgreSQL (local or Neon):

```sql
CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT,
    summary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Run the backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env` with your database and Groq credentials:

```env
DATABASE_URL=your_postgresql_connection_string
GROQ_API_KEY=your_groq_api_key
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

### 4. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.