import facade from "../api/apiFacade";
import ErrorMessage from "../components/ErrorMessage";
import NewNoteForm from "../components/notes/NewNoteForm";
import NoteList from "../components/notes/NoteList";
import useNotes from "../components/notes/useNotes";
import ImageGrid from "../components/images/ImageGrid";
import useSavedItems from "../components/saved/useSavedItems";
import useTheme from "../components/themes/useTheme";
import ThemeToggle from "../components/themes/ThemeToggle";

// Brugerens egen side med noter, gemte billeder og malerier. Kræver login
function ProfilePage() {
  const { userId } = facade.getTokenData();
  const { notes, errorMessage, addNote, deleteNote, updateNote } =
    useNotes(userId);
  const saved = useSavedItems(userId);
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="profile-page" data-theme={theme}>
      <div className="profile-header">
        <h1>Min side</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      {/* hver <section> er en boks på siden */}
      <div className="profile-dashboard">
        <section className="profile-section profile-notes">
          <h2>Mine noter</h2>
          <NewNoteForm onSave={addNote} />
          <ErrorMessage message={errorMessage} />
          {/* NoteList melder slet nr 5, hook gør arbejdet */}
          <NoteList notes={notes} onDelete={deleteNote} onUpdate={updateNote} />
        </section>
        <section className="profile-section profile-images">
          <h2>Gemte billeder</h2>
          <ErrorMessage message={saved.errorMessage} />
          {saved.images.length === 0 && (
            <p>Du har ingen gemte billeder endnu.</p>
          )}
          <ImageGrid images={saved.images} onDelete={saved.deleteImage} />
        </section>
        <section className="profile-section profile-paintings">
          <h2>Gemte malerier</h2>
          {saved.paintings.length === 0 && (
            <p>Du har ingen gemte malerier endnu.</p>
          )}
          <ImageGrid images={saved.paintings} onDelete={saved.deletePainting} />
        </section>
      </div>
    </main>
  );
}

export default ProfilePage;
