from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import Document
from ai_service import generate_summary
import crud

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://document-summarizer-eosin.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Document API is running"}


@app.get("/documents")
def get_documents():
    documents = crud.get_all_documents()
    return {"documents": documents}


@app.get("/documents/{doc_id}")
def get_document(doc_id: int):
    doc = crud.get_document_by_id(doc_id)
    if doc is None:
        raise HTTPException(status_code=404, detail="Document not found")
    return doc


@app.post("/documents", status_code=201)
def create_document(doc: Document):
    new_id = crud.create_document(doc.title, doc.content)
    return {"message": "Document created successfully", "id": new_id}


@app.put("/documents/{doc_id}")
def update_document(doc_id: int, updated_doc: Document):
    updated = crud.update_document(doc_id, updated_doc.title, updated_doc.content)
    if not updated:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"message": "Document updated successfully"}


@app.delete("/documents/{doc_id}")
def delete_document(doc_id: int):
    deleted = crud.delete_document(doc_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"message": "Document deleted successfully"}


@app.post("/documents/{doc_id}/summarize")
def summarize_document(doc_id: int):
    # 1. Fetch document (DB connection opens and closes immediately)
    doc = crud.get_document_by_id(doc_id)
    if doc is None:
        raise HTTPException(status_code=404, detail="Document not found")

    # 2. Call Groq AI (no DB connection held open while waiting)
    try:
        summary_text = generate_summary(doc["content"])
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"AI summarization failed: {str(e)}",
        )

    # 3. Save summary back to PostgreSQL
    crud.update_document_summary(doc_id, summary_text)

    return {"id": doc_id, "summary": summary_text}