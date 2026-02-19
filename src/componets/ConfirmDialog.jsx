function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(2, 6, 23, 0.55)",
        display: "grid",
        placeItems: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: "min(420px, 92vw)",
          background: "#ffffff",
          borderRadius: "10px",
          padding: "1rem",
          border: "1px solid #dbe2ea",
        }}
      >
        <h2 style={{ margin: "0 0 0.5rem" }}>{title}</h2>
        <p style={{ margin: "0 0 1rem", color: "#475569" }}>{message}</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
          <button className="btn secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn danger" type="button" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
