import { useState } from "react";

function DocumentCard({ doc, onSummarize, onUpdate, onDelete }) {
  const [summarizing, setSummarizing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(doc.title);
  const [editContent, setEditContent] = useState(doc.content);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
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

  function startEdit() {
    setEditTitle(doc.title);
    setEditContent(doc.content);
    setError(null);
    setIsEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await onUpdate(doc.id, editTitle.trim(), editContent.trim());
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${doc.title}"?`)) return;

    setDeleting(true);
    setError(null);
    try {
      await onDelete(doc.id);
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  if (isEditing) {
    return (
      <article className="card">
        <form onSubmit={handleSave} className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            disabled={saving}
          />
          <textarea
            rows={4}
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            disabled={saving}
          />
          {error && <p className="error-text">{error}</p>}
          <div className="button-row">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsEditing(false)}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
      </article>
    );
  }

  return (
    <article className="card">
      <h2 className="card-title">{doc.title}</h2>
      <p className="card-content">{doc.content}</p>

      {doc.summary && (
        <div className="summary-box">
          <strong>AI Summary</strong>
          <p>{doc.summary}</p>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      <div className="button-row">
        <button
          type="button"
          className="btn-primary"
          onClick={handleSummarize}
          disabled={summarizing || deleting}
        >
          {summarizing
            ? "Summarizing..."
            : doc.summary
              ? "Regenerate Summary"
              : "Summarize with AI"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={startEdit}
          disabled={summarizing || deleting}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-danger"
          onClick={handleDelete}
          disabled={summarizing || deleting}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}

export default DocumentCard;