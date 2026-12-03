import { getCategoryName } from "./CategoryNames";

// Et kort der viser et ord og en kategori. Bruges i WordPromptsPage.jsx
function WordCard({ category, word, variant }) {
  return (
    <div className={`word-card word-card--${variant}`}>
      <span className="word-card-category">{getCategoryName(category)}</span>
      <span className="word-card-word">{word}</span>
    </div>
  );
}

export default WordCard;
