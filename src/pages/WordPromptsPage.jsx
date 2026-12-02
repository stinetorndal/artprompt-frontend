import { useState, useEffect } from "react";
import facade from "../api/apiFacade";
import WordPromptForm from "../components/prompts/WordPromptForm.jsx";
import PromptResult from "../components/prompts/PromptResult";
import ErrorMessage from "../components/ErrorMessage";

// Side, hvor brugeren vælger to kategorier og får et tilfældigt ord fra hver
function WordPromptsPage() {
  const [categories, setCategories] = useState([]);
  // De to ord og deres kategorier. null = intet resultat endnu
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Henter kategorierne én gang, når siden åbner
  useEffect(() => {
    async function loadCategories() {
      try {
        setCategories(await facade.fetchData("/prompts/categories"));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadCategories();
  }, []);

  // Spørger backend om to tilfældige ord og gemmer dem sammen med kategorierne
  async function handleGetWords(cat1, cat2) {
    const data = await facade.fetchData(
      `/prompts/random?cat1=${cat1}&cat2=${cat2}`,
    );
    setResult({ cat1: cat1, cat2: cat2, word1: data.word1, word2: data.word2 });
  }

  return (
    <main className="prompt-page">
      <h1>Ordprompter</h1>
      <p>Vælg to kategorier, og få et tilfældigt ord fra hver.</p>
      <ErrorMessage message={errorMessage} />
      <WordPromptForm categories={categories} onSubmit={handleGetWords} />
      <PromptResult result={result} />
    </main>
  );
}

export default WordPromptsPage;
