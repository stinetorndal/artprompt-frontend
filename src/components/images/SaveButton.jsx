import { useState } from "react";
import ErrorMessage from "../ErrorMessage";

// Knap til at gemme et billede eller maleri. Viser "Gem", "Gemt ✓" eller en fejl.
// Siden bestemmer, hvad der skal gemmes, via onSave
function SaveButton({ onSave }) {
  const [saved, setSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Kalder sidens onSave funktion, hvis den lykkes, sættes saved=true, ellers vises fejlbesked
  async function handleClick() {
    setErrorMessage("");
    try {
      await onSave();
      setSaved(true);
    } catch (err) {
      setErrorMessage(err.message);
    }
  }
  if (saved) {
    return <p className="save-status">Gemt ✓</p>;
  }
  return (
    <>
      <button type="button" className="save-button" onClick={handleClick}>
        Gem
      </button>
      <ErrorMessage message={errorMessage} />
    </>
  );
}

export default SaveButton;
