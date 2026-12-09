import { useState, useEffect } from "react";
import facade from "../../api/apiFacade";

// Custom hook: henter alle kategorier, når komponenten åbner
function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      setCategories(await facade.fetchData("/prompts/categories"));
    }
    loadCategories();
  }, []);

  return categories;
}

export default useCategories;
