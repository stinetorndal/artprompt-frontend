import { useRef, useState } from "react";
import ErrorMessage from "../ErrorMessage";

// Formular til ny note. Uncontrolled / React læser dem først når der trykkes gem

function NewNoteForm({ onSave }) {
  const textRef = useRef(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Læser teksten fra feltet, sender den til siden og tømmer feltet
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    try {
      await onSave(textRef.current.value);
      textRef.current.value = ""; // tømmer felt efter save
    } catch (err) {
      setErrorMessage(err.message);
    }
  }
  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="new-note">Opret ny note</label>
      <textarea id="new-note" ref={textRef} rows="3" />
      <ErrorMessage message={errorMessage} />
      <button type="submit" className="button-primary">
        Gem note
      </button>
    </form>
  );
}

export default NewNoteForm;
