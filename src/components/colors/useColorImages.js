import { useState, useEffect } from "react";
import facade from "../../api/apiFacade";

// Custom hook: henter billeder fra Unsplash i den valgte farve.
// Henter igen, når farven eller tælleren ændrer sig. Er der ingen farve, hentes intet
function useColorImages(color, refreshCount) {
  const [images, setImages] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    if (!color) {
      return;
    }
    async function loadImages() {
      setErrorMessage("");
      try {
        setImages(await facade.fetchData(`/unsplash/color?color=${color}`));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadImages();
  }, [color, refreshCount]);

  return { images, errorMessage };
}

export default useColorImages;
