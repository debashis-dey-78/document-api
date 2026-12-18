import { useEffect, useState } from "react";
import { getDocuments } from "./api";

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDocuments() {
      try {
        const data = await getDocuments();
        setDocuments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDocuments();
  }, []);

  return (
    <main style={{ maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Document Summarizer</h1>

      {loading && <p>Loading documents...</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && documents.length === 0 && (
        <p>No documents yet. Create one to get started.</p>
      )}

      {!loading && !error && documents.length > 0 && (
        <section>
          {documents.map((doc) => (
            <article
              key={doc.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <h2>{doc.title}</h2>
              <p>{doc.content}</p>
              {doc.summary && (
                <div style={{ marginTop: "0.75rem", padding: "0.75rem", background: "#f5f5f5", borderRadius: "6px" }}>
                  <strong>AI Summary:</strong>
                  <p style={{ margin: "0.25rem 0 0" }}>{doc.summary}</p>
                </div>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default App;