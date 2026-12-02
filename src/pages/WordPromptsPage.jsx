import facade from "../api/apiFacade";
import { useState, useEffect } from "react";
import CategorySelect from "../components/forms/CategorySelect";

function WordPromptsPage() {
  const [categories, setCategories] = useState([]);
  const [cat1, setCat1] = useState("");
  const [cat2, setCat2] = useState("");
  //Henter kategorier fra backend
  useEffect(() => {
    async function loadCategories() {
      const data = await facade.fetchData("/prompts/categories");
      setCategories(data);
    }
    loadCategories();
  }, []);

  return (
    <main>
      <h1>Vælg fra to kategorier og få vist to ord</h1>
      <CategorySelect
        id="cat1"
        label="Første kategori"
        value={cat1}
        onChange={setCat1}
        categories={categories}
      />
      <CategorySelect
        id="cat2"
        label="Anden kategori"
        value={cat2}
        onChange={setCat2}
        categories={categories.filter((category) => category !== cat1)}
      />
    </main>
  );
}

export default WordPromptsPage;
