import ErrorMessage from "../ErrorMessage";
import NewNoteForm from "../notes/NewNoteForm";
import NoteList from "../notes/NoteList";
import useNotes from "../notes/useNotes";

// Boksen med brugerens noter: opret, vis, ret og slet
function NotesSection({ userId }) {
  const { notes, errorMessage, addNote, deleteNote, updateNote } =
    useNotes(userId);

  return (
    <section className="profile-section profile-notes">
      <h2>Mine noter</h2>
      <NewNoteForm onSave={addNote} />
      <ErrorMessage message={errorMessage} />
      <NoteList notes={notes} onDelete={deleteNote} onUpdate={updateNote} />
    </section>
  );
}

export default NotesSection;
