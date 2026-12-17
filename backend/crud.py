from database import get_db_connection


def get_all_documents():
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT id, title, content, summary FROM documents;")
            rows = cur.fetchall()

    documents = []
    for row in rows:
        documents.append({
            "id": row[0],
            "title": row[1],
            "content": row[2],
            "summary": row[3],
        })
    return documents


def get_document_by_id(doc_id: int):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, title, content, summary FROM documents WHERE id = %s;",
                (doc_id,),
            )
            row = cur.fetchone()

    if row is None:
        return None

    return {
        "id": row[0],
        "title": row[1],
        "content": row[2],
        "summary": row[3],
    }


def create_document(title: str, content: str):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO documents (title, content) VALUES (%s, %s) RETURNING id;",
                (title, content),
            )
            new_id = cur.fetchone()[0]
    return new_id


def update_document(doc_id: int, title: str, content: str):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE documents SET title = %s, content = %s WHERE id = %s;",
                (title, content, doc_id),
            )
            return cur.rowcount > 0


def delete_document(doc_id: int):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM documents WHERE id = %s;", (doc_id,))
            return cur.rowcount > 0


def update_document_summary(doc_id: int, summary: str):
    with get_db_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE documents SET summary = %s WHERE id = %s;",
                (summary, doc_id),
            )