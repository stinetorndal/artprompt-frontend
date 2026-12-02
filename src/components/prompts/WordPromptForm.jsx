import { useState } from "react";
import CategorySelect from "../forms/CategorySelect";
import ErrorMessage from "../ErrorMessage";

// Formular med to dropdowns og en knap.
// Husker selv de valgte kategorier. Siden bestemmer, hvad der sker ved klik
function WordPromptForm({ categories, onSubmit }) {
  const [cat1, setCat1] = useState("");
  const [cat2, setCat2] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Skifter første kategori. Er den samme som den anden, nulstilles den anden
  function handleCat1Change(value) {
    setCat1(value);
    if (value === cat2) {
      setCat2("");
    }
  }

  // Kalder sidens onSubmit med de to kategorier. Går det galt, vises fejlen
  async function handleClick() {
    setErrorMessage("");
    try {
      await onSubmit(cat1, cat2);
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  return (
    <div className="form">
      <CategorySelect
        id="cat1"
        label="Første kategori"
        value={cat1}
        onChange={handleCat1Change}
        categories={categories}
      />
      <CategorySelect
        id="cat2"
        label="Anden kategori"
        value={cat2}
        onChange={setCat2}
        categories={categories.filter((category) => category !== cat1)}
      />
      <ErrorMessage message={errorMessage} />
      <button
        type="button"
        className="button-primary"
        onClick={handleClick}
        disabled={!cat1 || !cat2}
      >
        Giv mig to ord
      </button>
    </div>
  );
}

export default WordPromptForm;
