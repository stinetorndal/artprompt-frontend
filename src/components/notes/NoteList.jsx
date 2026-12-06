import NoteItem from "./NoteItem";

// Viser brugerens noter. Er der ingen, vises tekst
function NoteList({ notes, onDelete, onUpdate }) {
  if (notes.length === 0) {
    return <p>Du har ingen noter endnu.</p>;
  }
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}

export default NoteList;
