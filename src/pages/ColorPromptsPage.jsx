import { useState } from "react";
import { useSearchParams, useOutletContext } from "react-router";
import facade from "../api/apiFacade";
import ColorPicker from "../components/colors/ColorPicker";
import ErrorMessage from "../components/ErrorMessage";
import ImageGrid from "../components/images/ImageGrid";
import useColorImages from "../components/colors/useColorImages";
import { toGridImage } from "../components/colors/unsplashHelpers";

// Side, hvor brugeren vælger en farve og ser billeder fra Unsplash i den farve.
// Den valgte farve står i adressen, fx /color?color=RED.
// Data hentes af useColorImages. Siden viser dem og håndterer brugerens valg
function ColorPromptsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const color = searchParams.get("color");
  const [refreshCount, setRefreshCount] = useState(0);
  const { loggedIn } = useOutletContext();
  const { images, errorMessage } = useColorImages(color, refreshCount);

  // Sætter den valgte farve i adressen
  function handleSelectColor(newColor) {
    setSearchParams({ color: newColor });
  }

  // Gemmer et billede på brugerens liste. Backend finder brugeren ud fra tokenet
  async function handleSaveImage(image) {
    await facade.fetchData("/images/save", "POST", image.data);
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
          onClick={() => setRefreshCount(refreshCount + 1)}
        >
          Vis 10 nye billeder med samme farve
        </button>
      )}
      <ErrorMessage message={errorMessage} />
      <ImageGrid
        images={images.map((image) => toGridImage(image, color))}
        onSave={loggedIn ? handleSaveImage : undefined}
      />
    </main>
  );
}

export default ColorPromptsPage;
