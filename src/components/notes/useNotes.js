import { useState, useEffect } from "react";
import facade from "../../api/apiFacade";

// Custom hook: henter brugerens noter og kan oprette nye
function useNotes(userId) {
  const [notes, setNotes] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // Henter noterne, når siden åbner
  useEffect(() => {
    async function loadNotes() {
      try {
        setNotes(await facade.fetchData(`/notes/user/${userId}`));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadNotes();
  }, [userId]);

  // Opretter en note i backend og sætter den øverst i listen
  async function addNote(text) {
    const newNote = await facade.fetchData("/notes/save", "POST", {
      text: text,
    });
    //laver ny liste med nye note først og de ældre bagefter ... betyder spread = pak elementer ud her
    setNotes([newNote, ...notes]);
  }

  async function deleteNote(id) {
    try {
      await facade.fetchData(`/notes/${id}`, "DELETE");
      //Ny liste med IKKE slettede noter. Sletter ikke gamle liste, opretter ny []
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  // Retter en note i backend og opdaterer teksten i listen
  async function updateNote(id, text) {
    try {
      await facade.fetchData(`/notes/${id}`, "PUT", { text: text });
      setNotes(
        notes.map((note) => (note.id === id ? { ...note, text: text } : note)),
      );
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  return { notes, errorMessage, addNote, deleteNote, updateNote };
}

export default useNotes;
