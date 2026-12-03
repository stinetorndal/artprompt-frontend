import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import facade from "../api/apiFacade";
import ColorPicker from "../components/colors/ColorPicker";
import ErrorMessage from "../components/ErrorMessage";
import ImageGrid from "../components/images/ImageGrid";
import { getColorName } from "../components/colors/colorNames";

function toGridImage(unsplashImage, color) {
  return {
    id: unsplashImage.id,
    src: unsplashImage.urls.regular,
    alt: `Billede fra Unsplash i farven ${getColorName(color)}`,
    caption: `Foto: ${unsplashImage.user.name} på Unsplash`,
  };
}

// Side, hvor brugeren vælger en farve og ser billeder fra Unsplash i den farve.
// Den valgte farve står i adressen, fx /color?color=RED
function ColorPromptsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const color = searchParams.get("color");
  const [images, setImages] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  // Henter billeder, hver gang farven i adressen ændrer sig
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

  // Sætter den valgte farve i adressen
  function handleSelectColor(newColor) {
    setSearchParams({ color: newColor });
  }
  function handleRefresh() {
    setRefreshCount(refreshCount + 1);
  }

  return (
    <main className="prompt-page">
      <h1>En farve</h1>
      <p>Vælg en farve, og se billeder fra Unsplash i den farve.</p>
      <ColorPicker selectedColor={color} onSelect={handleSelectColor} />
      {color && (
        <button
          type="button"
          className="button-secondary refresh-button"
          onClick={handleRefresh}
        >
          Vis 10 nye billeder med samme farve
        </button>
      )}
      <ErrorMessage message={errorMessage} />
      <ImageGrid images={images.map((image) => toGridImage(image, color))} />
    </main>
  );
}

export default ColorPromptsPage;
