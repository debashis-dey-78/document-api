# Document Management API

A RESTful API built with Python and FastAPI for managing documents, backed by a PostgreSQL database.

## Features
- Create, Read, Update, and Delete (CRUD) documents.
- PostgreSQL database integration using `psycopg` 3.
- Environment variable management using `python-dotenv`.
- Interactive API documentation with Swagger UI.

## Tech Stack
- **Framework:** FastAPI
- **Database:** PostgreSQL
- **Driver:** psycopg 3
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

4. Set up your environment variables. Create a `.env` file in the root directory and add your PostgreSQL credentials:
   DB_NAME=your_database_name
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432

5. Set up the database table (Run this in your PostgreSQL shell):
   CREATE TABLE documents (
       id SERIAL PRIMARY KEY,
       title TEXT NOT NULL,
       content TEXT,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

6. Run the server:
   python -m uvicorn main:app --reload

7. Access the API docs at `http://127.0.0.1:8000/docs`.

## API Endpoints
- `GET /documents` - Retrieve all documents
- `POST /documents` - Create a new document
- `PUT /documents/{id}` - Update an existing document
- `DELETE /documents/{id}` - Delete a document