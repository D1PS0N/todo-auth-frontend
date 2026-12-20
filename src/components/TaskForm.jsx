import { useState } from "react";

function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onCreate({ title: title.trim(), description: description.trim(), dueDate });
    setSaving(false);
    if (ok) {
      setTitle("");
      setDescription("");
      setDueDate("");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a task</h2>

      <label htmlFor="task-title">Title</label>
      <input
        id="task-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label htmlFor="task-due">Due date</label>
      <input
        id="task-due"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <button type="submit" className="btn-primary" disabled={saving}>
        {saving ? "Adding…" : "Add task"}
      </button>
    </form>
  );
}

export default TaskForm;
