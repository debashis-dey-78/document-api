from fastapi import FastAPI, HTTPException
from database import get_db_connection
from schemas import Document
from ai_service import generate_summary

app = FastAPI()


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

@app.get("/documents/{doc_id}")
def get_document(doc_id: int):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        "SELECT id, title, content, summary FROM documents WHERE id = %s;",
        (doc_id,)
    )
    row = cur.fetchone()
    cur.close()
    conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Document not found")

    return{
        "id": row[0],
        "title": row[1],
        "content": row[2],
        "summary": row[3],
    }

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
        raise HTTPException(status_code=404, detail="Document not found")

    content = row[0]

    # 2. Send the content to Groq via ai_service (protected with try/except)
    try:
        summary_text = generate_summary(content)
    except Exception as e:
        cur.close()
        conn.close()
        raise HTTPException(
            status_code=502,
            detail=f"AI summarization failed: {str(e)}",
        )

    # 3. Save the summary back to the database
    cur.execute(
        "UPDATE documents SET summary = %s WHERE id = %s;",
        (summary_text, doc_id),
    )
    conn.commit()

    cur.close()
    conn.close()

    return {"id": doc_id, "summary": summary_text}