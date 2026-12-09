import { useState } from "react";
import { useSearchParams, useOutletContext } from "react-router";
import facade from "../api/apiFacade";
import ArtistSelect from "../components/paintings/ArtistSelect";
import ImageGrid from "../components/images/ImageGrid";
import ErrorMessage from "../components/ErrorMessage";
import usePaintings from "../components/paintings/usePaintings";
import { toGridImage } from "../components/paintings/paintingHelpers";

// Side med malerier fra Rijksmuseum. Kunstneren står i adressen, fx /painters?artist=HALS.
// Data hentes af usePaintings. Siden viser dem og håndterer brugerens valg
function PainterPromptsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const artist = searchParams.get("artist") || "";
  const [refreshCount, setRefreshCount] = useState(0);
  const { loggedIn } = useOutletContext();
  const { artists, paintings, errorMessage } = usePaintings(
    artist,
    refreshCount,
  );

  // Sætter kunstneren i adressen. "Alle kunstnere" fjerner den fra adressen
  function handleSelectArtist(newArtist) {
    setSearchParams(newArtist ? { artist: newArtist } : {});
  }

  // Gemmer et maleri på brugerens liste. Backend finder brugeren ud fra tokenet
  async function handleSavePainting(image) {
    await facade.fetchData("/paintings/save", "POST", image.data);
  }

  return (
    <main className="prompt-page">
      <h1>Kendte malere</h1>
      <p>
        Se malerier fra Rijksmuseum. Vælg en kunstner, eller se tilfældige
        malerier.
      </p>
      <ArtistSelect
        artists={artists}
        value={artist}
        onChange={handleSelectArtist}
      />
      <button
        type="button"
        className="button-secondary refresh-button"
        onClick={() => setRefreshCount(refreshCount + 1)}
      >
        Vis op til 5 nye malerier
      </button>
      <ErrorMessage message={errorMessage} />
      <ImageGrid
        images={paintings.filter((p) => p.url).map(toGridImage)}
        onSave={loggedIn ? handleSavePainting : undefined}
      />
    </main>
  );
}

export default PainterPromptsPage;
