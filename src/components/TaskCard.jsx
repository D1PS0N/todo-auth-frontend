import { useState } from "react";

const toInputDate = (value) => (value ? String(value).slice(0, 10) : "");

const formatDate = (value) => {
  if (!value) return "No due date";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "No due date"
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

function TaskCard({ task, busy, onToggle, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [dueDate, setDueDate] = useState(toInputDate(task.dueDate));

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(toInputDate(task.dueDate));
    setEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const ok = await onSave(task._id, {
      title: title.trim(),
      description: description.trim(),
      dueDate,
    });
    if (ok) setEditing(false);
  };

  if (editing) {
    return (
      <form className="card" onSubmit={handleSave}>
        <label htmlFor={`t-${task._id}`}>Title</label>
        <input
          id={`t-${task._id}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <label htmlFor={`d-${task._id}`}>Description</label>
        <textarea
          id={`d-${task._id}`}
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label htmlFor={`u-${task._id}`}>Due date</label>
        <input
          id={`u-${task._id}`}
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <div className="card-actions">
          <button type="submit" className="btn-primary" disabled={busy}>
            Save changes
          </button>
          <button type="button" onClick={() => setEditing(false)} disabled={busy}>
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <article className={`card ${task.isCompleted ? "done" : ""}`}>
      <label className="check">
        <input
          type="checkbox"
          checked={Boolean(task.isCompleted)}
          disabled={busy}
          onChange={() => onToggle(task)}
        />
        <span className="card-title">{task.title}</span>
      </label>

      <p className="card-desc">{task.description || "No description"}</p>
      <p className="card-due">Due {formatDate(task.dueDate)}</p>

      <div className="card-actions">
        <button type="button" onClick={startEdit} disabled={busy}>
          Edit
        </button>
        <button
          type="button"
          className="btn-danger"
          onClick={() => onDelete(task._id)}
          disabled={busy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
