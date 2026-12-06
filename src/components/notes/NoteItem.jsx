import { useState } from "react";

// Én note. Kan vises eller rettes
function NoteItem({ note, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note.text);

  // Spørger brugeren, før noten slettes
  function handleDelete() {
    if (window.confirm("Vil du slette noten?")) {
      onDelete(note.id);
    }
  }

  // Gemmer den nye tekst og går tilbage til visning
  async function handleSave() {
    await onUpdate(note.id, text);
    setEditing(false);
  }

  // Sætter teksten tilbage og går tilbage til visning
  function handleCancel() {
    setText(note.text);
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="note-item">
        <textarea
          className="note-edit"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="note-actions">
          <button className="note-button" onClick={handleSave}>
            Gem
          </button>
          <button className="note-button" onClick={handleCancel}>
            Fortryd
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="note-item">
      <p className="note-text">{note.text}</p>
      <span className="note-date">{note.createdAt}</span>
      <div className="note-actions">
        <button className="note-button" onClick={() => setEditing(true)}>
          Ret
        </button>
        <button className="note-button" onClick={handleDelete}>
          Slet
        </button>
      </div>
    </li>
  );
}

export default NoteItem;
// CONTROLLED COMPONENT value + onChange + useState
