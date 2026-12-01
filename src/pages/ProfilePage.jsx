import facade from "../api/apiFacade";
import NewNoteForm from "../components/notes/NewNoteForm";

// Brugerens egen side med noter, gemte billeder og malerier
function ProfilePage() {
  // Gemmer en ny note i backend. Backend finder selv brugeren ud fra tokenet
  async function handleSaveNote(text) {
    await facade.fetchData("/notes/save", "POST", { text: text });
  }
  return (
    <main>
      <div className="form-card">
        <h1>Min side</h1>
        <NewNoteForm onSave={handleSaveNote} />
      </div>
    </main>
  );
}

export default ProfilePage;
