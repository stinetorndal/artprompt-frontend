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
  // Sletter et gemt billede i backend og fjerner det fra listen
  async function deleteImage(id) {
    try {
      await facade.fetchData(`/images/${id}`, "DELETE");
      setImages(images.filter((image) => image.id !== id));
    } catch (err) {
      setErrorMessage(err.message);
    }
  }
  // Sletter et gemt maleri i backend og fjerner det fra listen
  async function deletePainting(id) {
    try {
      await facade.fetchData(`/paintings/${id}`, "DELETE");
      setPaintings(paintings.filter((painting) => painting.id !== id));
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  return { images, paintings, errorMessage, deleteImage, deletePainting };
}

export default useSavedItems;
