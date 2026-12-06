import { useState, useEffect } from "react";
import facade from "../../api/apiFacade";
import { savedImageToGrid, savedPaintingToGrid } from "./savedHelpers";

// Custom hook: henter brugerens gemte billeder og malerier
function useSavedItems(userId) {
  const [images, setImages] = useState([]);
  const [paintings, setPaintings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadSavedItems() {
      try {
        const savedImages = await facade.fetchData(`/images/user/${userId}`);
        const savedPaintings = await facade.fetchData(
          `/paintings/user/${userId}`,
        );
        // savedImages.map(savedImageToGrid) er en kort måde at skrive savedImages.map((image) => savedImageToGrid(image))
        setImages(savedImages.map(savedImageToGrid));
        setPaintings(savedPaintings.map(savedPaintingToGrid));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadSavedItems();
  }, [userId]);
  return { images, paintings, errorMessage };
}

export default useSavedItems;
