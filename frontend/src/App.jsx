import { useCallback, useEffect, useState } from "react";
import { createDocument, getDocuments, summarizeDocument } from "./api";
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

  return (
    <main style={{ maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Document Summarizer</h1>

      <DocumentForm onCreate={handleCreate} />

      {loading && <p>Loading documents...</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && documents.length === 0 && (
        <p>No documents yet. Create one to get started.</p>
      )}

      {!loading && !error && documents.length > 0 && (
        <section>
          {documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              onSummarize={handleSummarize}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default App;