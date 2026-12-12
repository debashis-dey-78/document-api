from fastapi import FastAPI
from pydantic import BaseModel
from database import get_db_connection
import os
import openai  # NEW: Import the OpenAI library
from dotenv import load_dotenv


# Load environment variables BEFORE using os.getenv
load_dotenv() 

app = FastAPI()

# NEW: Configure the OpenAI client to point to Groq
client = openai.OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key=os.getenv("GROQ_API_KEY")
)

class Document(BaseModel):
    title: str
    content: str

@app.get("/")
def home():
    return {"message": "Document API is running"}

@app.get("/documents")
def get_documents():
    conn = get_db_connection()
    cur = conn.cursor()
    # NEW: Include summary in the SELECT
    cur.execute("SELECT id, title, content, summary FROM documents;")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return {"documents": rows}

@app.post("/documents", status_code=201)
def create_document(doc: Document):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO documents (title, content) VALUES (%s, %s) RETURNING id;",
        (doc.title, doc.content)
    )
    new_id = cur.fetchone()[0]
    conn.commit()
    cur.close()
    conn.close()
    return {"message": "Document created successfully", "id": new_id}

@app.put("/documents/{doc_id}")
def update_document(doc_id: int, updated_doc: Document):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        "UPDATE documents SET title = %s, content = %s WHERE id = %s;",
        (updated_doc.title, updated_doc.content, doc_id)
    )
    updated_rows = cur.rowcount
    conn.commit()
    cur.close()
    conn.close()
    if updated_rows == 0:
        return {"error": "Document not found"}
    return {"message": "Document updated successfully"}

@app.delete("/documents/{doc_id}")
def delete_document(doc_id: int):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM documents WHERE id = %s;", (doc_id,))
    deleted_rows = cur.rowcount
    conn.commit()
    cur.close()
    conn.close()
    if deleted_rows == 0:
        return {"error": "Document not found"}
    return {"message": "Document deleted successfully"}

# NEW: The AI Summarization Route
@app.post("/documents/{doc_id}/summarize")
def summarize_document(doc_id: int):
    conn = get_db_connection()
    cur = conn.cursor()
    
    # 1. Fetch the document from the database
    cur.execute("SELECT content FROM documents WHERE id = %s;", (doc_id,))
    row = cur.fetchone()
    
    if row is None:
        cur.close()
        conn.close()
        return {"error": "Document not found"}
        
    content = row[0]
    
    # 2. Send the content to Groq for summarization
    # We use a free, fast model (llama-3.1-8b-instant)
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {"role": "system", "content": "You are a helpful assistant. Summarize the following text in 2 sentences."},
            {"role": "user", "content": content}
        ]
    )
    
    # 3. Extract the text response
    summary_text = response.choices[0].message.content
    
    # 4. Save the summary back to the database
    cur.execute(
        "UPDATE documents SET summary = %s WHERE id = %s;",
        (summary_text, doc_id)
    )
    conn.commit()
    
    cur.close()
    conn.close()
    
    return {"id": doc_id, "summary": summary_text}