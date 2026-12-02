import WordCard from "./WordCard";

// Viser de to ord som kort ved siden af hinanden.
// Er der intet resultat endnu, vises ingenting
function PromptResult({ result }) {
  if (!result) {
    return null;
  }
  return (
    <div className="prompt-result">
      <WordCard category={result.cat1} word={result.word1} variant="accent" />
      <WordCard category={result.cat2} word={result.word2} variant="light" />
    </div>
  );
}

export default PromptResult;
