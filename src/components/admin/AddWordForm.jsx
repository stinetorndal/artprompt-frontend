import { useState } from "react";
import facade from "../../api/apiFacade";
import CategorySelect from "../forms/CategorySelect";
import FormField from "../forms/FormField";
import ErrorMessage from "../ErrorMessage";
import { getCategoryName } from "../prompts/categoryNames";
import useCategories from "./useCategories";

// Formular, hvor admin tilføjer et nyt ord til en kategori
function AddWordForm() {
  const categories = useCategories();
  const [category, setCategory] = useState("");
  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Sender ordet til backend og viser svaret
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      const saved = await facade.fetchData("/prompts/words", "POST", {
        category: category,
        word: word,
      });
      setMessage(
        `"${saved.word}" er tilføjet til ${getCategoryName(saved.category)}`,
      );
      setWord("");
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <CategorySelect
        id="new-word-category"
        label="Kategori"
        categories={categories}
        value={category}
        onChange={setCategory}
      />
      <FormField
        id="new-word"
        label="Nyt ord"
        type="text"
        value={word}
        onChange={setWord}
        placeholder="fx pangolin"
      />
      <button type="submit" className="button-primary">
        Tilføj ord
      </button>
      <ErrorMessage message={errorMessage} />
      {message && <p className="success-message">{message}</p>}
    </form>
  );
}

export default AddWordForm;
