# Document Management API with AI Summarization

A RESTful API built with Python and FastAPI for managing documents, backed by a PostgreSQL database, and integrated with Groq AI for automatic text summarization.

## Features
- Create, Read, Update, and Delete (CRUD) documents.
- PostgreSQL database integration using `psycopg` 3.
- Environment variable management using `python-dotenv`.
- AI-powered text summarization using Groq's `gpt-oss-120b` model.
- Interactive API documentation with Swagger UI.

## Tech Stack
- **Framework:** FastAPI
- **Database:** PostgreSQL
- **Driver:** psycopg 3
- **AI Integration:** OpenAI Python client (configured for Groq API)
- **Language:** Python 3.12

## Installation & Setup

1. Clone the repository:
   git clone https://github.com/debashis-dey-78/document-api.git
   cd document-api

2. Create and activate a virtual environment:
   python3 -m venv .venv
   source .venv/bin/activate

3. Install dependencies:
   pip install -r requirements.txt

4. Set up your environment variables. Create a `.env` file in the root directory and add your credentials:
   DB_NAME=document_api_db
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   GROQ_API_KEY=your_groq_api_key

5. Set up the database table (Run this in your PostgreSQL shell):
   CREATE TABLE documents (
       id SERIAL PRIMARY KEY,
       title TEXT NOT NULL,
       content TEXT,
       summary TEXT,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

6. Run the server:
   python -m uvicorn main:app --reload

7. Access the API docs at `http://127.0.0.1:8000/docs`.

## API Endpoints
- `GET /documents` - Retrieve all documents (including summaries)
- `POST /documents` - Create a new document
- `PUT /documents/{id}` - Update an existing document
- `DELETE /documents/{id}` - Delete a document
- `POST /documents/{id}/summarize` - Generate and save an AI summary for a document