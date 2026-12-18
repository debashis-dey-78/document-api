import { useState } from "react";

function DocumentCard({ doc, onSummarize }) {
  const [summarizing, setSummarizing] = useState(false);
  const [error, setError] = useState(null);

  async function handleSummarize() {
    setSummarizing(true);
    setError(null);

    try {
      await onSummarize(doc.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setSummarizing(false);
    }
  }

  return (
    <article
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "1rem",
      }}
    >
      <h2 style={{ marginTop: 0 }}>{doc.title}</h2>
      <p>{doc.content}</p>

      {doc.summary && (
        <div
          style={{
            marginTop: "0.75rem",
            padding: "0.75rem",
            background: "#f5f5f5",
            borderRadius: "6px",
          }}
        >
          <strong>AI Summary:</strong>
          <p style={{ margin: "0.25rem 0 0" }}>{doc.summary}</p>
        </div>
      )}

      {error && <p style={{ color: "crimson", marginTop: "0.5rem" }}>Error: {error}</p>}

      <div style={{ marginTop: "0.75rem" }}>
        <button type="button" onClick={handleSummarize} disabled={summarizing}>
          {summarizing
            ? "Summarizing..."
            : doc.summary
              ? "Regenerate Summary"
              : "Summarize with AI"}
        </button>
      </div>
    </article>
  );
}

export default DocumentCard;