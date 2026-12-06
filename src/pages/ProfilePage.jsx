import facade from "../api/apiFacade";
import ErrorMessage from "../components/ErrorMessage";
import NewNoteForm from "../components/notes/NewNoteForm";
import NoteList from "../components/notes/NoteList";
import useNotes from "../components/notes/useNotes";

// Brugerens egen side med noter, gemte billeder og malerier. Kræver login
function ProfilePage() {
  const { userId } = facade.getTokenData();
  const { notes, errorMessage, addNote, deleteNote, updateNote } =
    useNotes(userId);

  return (
    <main className="profile-page">
      <h1>Min side</h1>
      <section className="profile-section">
        <h2>Mine noter</h2>
        <NewNoteForm onSave={addNote} />
        <ErrorMessage message={errorMessage} />
        {/* NoteList melder slet nr 5, hook gør arbejdet */}
        <NoteList notes={notes} onDelete={deleteNote} onUpdate={updateNote} />
      </section>
    </main>
  );
}

export default ProfilePage;
