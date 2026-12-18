import { useCallback, useEffect, useState } from "react";
import {
  createDocument,
  deleteDocument,
  getDocuments,
  summarizeDocument,
  updateDocument,
} from "./api";
import DocumentCard from "./components/DocumentCard";
import DocumentForm from "./components/DocumentForm";

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDocuments = useCallback(async () => {
    try {
      setError(null);
      const data = await getDocuments();
      setDocuments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  async function handleCreate(title, content) {
    await createDocument(title, content);
    await loadDocuments();
  }

  async function handleSummarize(docId) {
    await summarizeDocument(docId);
    await loadDocuments();
  }

  async function handleUpdate(docId, title, content) {
    await updateDocument(docId, title, content);
    await loadDocuments();
  }

  async function handleDelete(docId) {
    await deleteDocument(docId);
    await loadDocuments();
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Document Summarizer</h1>
        <p>Save documents and generate quick AI summaries.</p>
      </header>

      <DocumentForm onCreate={handleCreate} />

      {loading && <p className="status-text">Loading documents...</p>}
      {error && <p className="error-text">Error: {error}</p>}

      {!loading && !error && documents.length === 0 && (
        <p className="status-text">No documents yet. Add one above to get started.</p>
      )}

      {!loading && !error && documents.length > 0 && (
        <section>
          {documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              onSummarize={handleSummarize}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default App;