import { useState } from "react";

function DocumentForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Both title and content are required.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await onCreate(title.trim(), content.trim());
      setTitle("");
      setContent("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "2rem",
      }}
    >
      <h2 style={{ marginTop: 0 }}>New Document</h2>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <div style={{ marginBottom: "0.75rem" }}>
        <label htmlFor="doc-title" style={{ display: "block", marginBottom: "0.25rem" }}>
          Title
        </label>
        <input
          id="doc-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter document title"
          style={{ width: "100%", padding: "0.5rem", boxSizing: "border-box" }}
          disabled={submitting}
        />
      </div>

      <div style={{ marginBottom: "0.75rem" }}>
        <label htmlFor="doc-content" style={{ display: "block", marginBottom: "0.25rem" }}>
          Content
        </label>
        <textarea
          id="doc-content"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste or write your document text..."
          style={{ width: "100%", padding: "0.5rem", boxSizing: "border-box" }}
          disabled={submitting}
        />
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Add Document"}
      </button>
    </form>
  );
}

export default DocumentForm;